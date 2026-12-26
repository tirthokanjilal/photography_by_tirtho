{
// every photo in viewing order: size, caption and the rule it follows
const PHOTOS={
"moon-in-hand":{w:1019,h:2048,caption:"The moon, within reach",rule:"Negative space"},
"two-palms":{w:2048,h:1536,caption:"Two palms leaning in",rule:"Rule of thirds"},
"side-by-side":{w:1536,h:2048,caption:"One on lookout, one feeling shy",rule:"Rule of thirds"},
"fallen-jasmine":{w:2048,h:1536,caption:"Fallen blossoms on dry leaves",rule:"Rule of thirds"},
"still-water":{w:2048,h:1226,caption:"The sun, and the sun again",rule:"Symmetry"},
"filament":{w:1536,h:2048,caption:"One small filament against the dark",rule:"Symmetry"},
"morning-road":{w:2048,h:1153,caption:"Low sun at the end of the road",rule:"Leading lines"},
"last-platform":{w:1536,h:2048,caption:"The platform after dark",rule:"Leading lines"},
"pale-road":{w:1152,h:2048,caption:"A bare tree where the road narrows",rule:"Leading lines"},
"palms-and-flowerbeds":{w:2048,h:1536,caption:"A garden between two palms",rule:"Natural framing"},
"yellow-in-the-leaves":{w:1589,h:2048,caption:"Brighter than every leaf around it",rule:"Natural framing"},
"candle":{w:1536,h:2048,caption:"A flame leaning into the dark",rule:"Negative space"},
"winter-crowns":{w:1536,h:2048,caption:"Bare crowns under an open sky",rule:"Negative space"},
"dragonfly":{w:2048,h:1536,caption:"A pause on a broken branch",rule:"Depth of field"},
"feather":{w:1153,h:2048,caption:"A feather that landed standing up",rule:"Depth of field"},
"marigold-field":{w:1350,h:1800,caption:"One marigold out of a whole field",rule:"Depth of field"},
"first-steps":{w:1536,h:2048,caption:"A step ahead of the flock",rule:"Colour contrast"},
"barbet":{w:2048,h:1536,caption:"Crimson crown, yellow brow",rule:"Colour contrast"},
"under-the-lamp":{w:1727,h:2048,caption:"Everyone wants the warm spot",rule:"Pattern, broken"},
"behind-the-branches":{w:2048,h:1424,caption:"Light caught in the branches",rule:"Backlight"},
"sun-in-a-dry-flower":{w:1272,h:2048,caption:"A dry flower holding the last of the sun",rule:"Backlight"},
"lone-bird":{w:1562,h:2048,caption:"One bird, holding its branch",rule:"Backlight"},
"night-watch":{w:1220,h:1800,caption:"A stare that never blinks first",rule:"Focus on the eyes"},
"half-asleep":{w:1536,h:2048,caption:"Paw up, eyes half closed",rule:"Focus on the eyes"}};
const ALL=Object.keys(PHOTOS);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const src=(f,s="")=>`assets/photos/${f}${s}.webp`,wid=(f,z)=>Math.round(PHOTOS[f].w*Math.min(1,z/Math.max(PHOTOS[f].w,PHOTOS[f].h)));
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t);
let prog=0;const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};

// lens parts
const ring=id=>`<span class="lbody"><i class="barrel"></i><i class="grip"></i><i class="gripl"></i><i class="trim"></i><i class="face"></i><svg class="eng" viewBox="-100 -100 200 200" aria-hidden="true"><defs><path id="t${id}" d="M-72.6 0A72.6 72.6 0 0 1 72.6 0"/><path id="b${id}" d="M-76.6 0A76.6 76.6 0 0 0 76.6 0"/></defs><text text-anchor="middle"><textPath href="#t${id}" startOffset="50%">PHOTOGRAPHY BY TIRTHO</textPath></text><text class="f" text-anchor="middle"><textPath href="#b${id}" startOffset="50%">16 11 8 5.6 4 2.8 1.8</textPath></text></svg><i class="well"></i></span><svg class="iris" viewBox="-100 -100 200 200" aria-hidden="true"></svg><i class="glass"></i>`;
const lens=$(".open .lens"),lens2=$(".cam .lens");
const slices=(n,cls,i,h,d)=>Array.from({length:n},(_,k)=>`<i class="sl ${cls(k)}" style="--i:${i}%;--h:${h}%;transform:translateZ(calc(var(--D)*${(-d*(n-k)/n).toFixed(4)}))"></i>`).join("");
const few=innerWidth<700?5:7;
lens.innerHTML=`<span class="ly" data-z="0"><i class="axis"></i></span><span class="ly" data-z="-1.2"><span class="plate"><img src="${src("moon-in-hand","-m")}" alt=""></span></span><span class="ly th" data-z="-.52">${slices(few,k=>k%3?"":"k",12,80,.2)}<i class="sl" style="--i:12%;--h:80%"></i></span><span class="ly" data-z="-.12"><i class="hous"></i><svg class="iris" viewBox="-100 -100 200 200"></svg></span><span class="ly" data-z=".16"><i class="el b"></i></span><span class="ly" data-z=".42"><i class="el"></i></span><span class="ly th" data-z=".88">${slices(few,k=>k===1?"v":k%2?"":"k",0,63,.2)}${ring(1).replace(/<svg class="iris".*$/,"")}</span>`;
lens2.innerHTML=`<img class="in" src="${src("tree-tunnel","-m")}" alt="" loading="lazy">`+ring(2);
// iris: nine blades that tile everything outside a turning nine-sided opening
const N=9,OPEN=114,R=140,TAU=Math.PI*2;
const makeIris=svg=>{svg.innerHTML=Array.from({length:N},(_,i)=>`<path fill="hsl(240 5% ${(10+9*Math.max(0,Math.cos(i/N*TAU+2.2))).toFixed(1)}%)"/>`).join("");const bl=$$("path",svg);let hole=OPEN,id=0,busy=false;
 let drawn=-1;const put=r=>{hole=r;if(Math.abs(r-drawn)<.35)return;drawn=r;svg.style.display=r>=OPEN?"none":"";const t=(1-r/OPEN)*1.15,v=Array.from({length:N+2},(_,i)=>[r*Math.cos(i/N*TAU+t),r*Math.sin(i/N*TAU+t)]);
  const out=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,m=a[0]*ux+a[1]*uy,q=Math.sqrt(m*m+R*R-r*r)-m;return[a[0]+ux*q,a[1]+uy*q]};
  bl.forEach((b,i)=>{const p=v[i+1],A=out(v[i],v[i+1]),B=out(v[i+1],v[i+2]);b.setAttribute("d",`M${p[0].toFixed(2)} ${p[1].toFixed(2)}L${A[0].toFixed(2)} ${A[1].toFixed(2)}A${R} ${R} 0 0 1 ${B[0].toFixed(2)} ${B[1].toFixed(2)}Z`)})};
 const move=(to,ms,shape=k=>1-Math.pow(1-k,3))=>new Promise(done=>{const me=++id,a=hole,t0=performance.now();busy=true;const f=t=>{if(me!==id)return done(false);const k=clamp((t-t0)/ms);put(mix(a,to,shape(k)));if(k<1)requestAnimationFrame(f);else{busy=false;done(true)}};requestAnimationFrame(f)});return{put,move,get busy(){return busy},stop(){id++;busy=false}}};
const ir1=makeIris($(".iris",lens)),ir2=makeIris($(".iris",lens2));
const REST=70;ir1.put(REST);ir2.put(calm?OPEN:3);
const flash=el=>calm||el.animate({opacity:[0,.85,0]},{duration:260,easing:"ease-out"});
const hit=(el,ms=110)=>{el.classList.add("hit");setTimeout(()=>el.classList.remove("hit"),ms)};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

// one press: blades snap shut, the next photo lands behind the lens, blades open
const SHOTS=["moon-in-hand","filament","side-by-side","yellow-in-the-leaves","night-watch","first-steps"],plate=$(".plate img"),told=$(".row p"),fire=$(".fire");
let frame=0,kick=0,firing=false;const ready=f=>{const i=new Image;i.src=src(f,"-m");return i.decode().catch(()=>{})};
const shoot=async()=>{if(firing||prog>.3)return;firing=true;hit(fire);const f=SHOTS[frame=(frame+1)%SHOTS.length],got=ready(f);
 if(!calm){await ir1.move(3,85,k=>k);flash($(".stick .flash"));kick=1;wake()}
 await Promise.race([got,wait(500)]);plate.src=src(f,"-m");told.textContent=PHOTOS[f].caption;if(!calm&&prog<=.3)await ir1.move(REST,260);firing=false;ready(SHOTS[(frame+1)%SHOTS.length])};
fire.onclick=lens.onclick=shoot;addEventListener("load",()=>setTimeout(()=>ready(SHOTS[1]),900));
let roll=0;const CAM=["tree-tunnel","morning-road","fallen-jasmine","sun-in-a-dry-flower"],inside=$(".in",lens2),camera=$(".cam");
const snap=async next=>{hit(camera,140);if(calm){if(next)inside.src=src(CAM[roll=(roll+1)%4],"-m");return}const f=next?CAM[roll=(roll+1)%4]:0,got=f&&ready(f);await ir2.move(3,85,k=>k);flash($(".flash",camera));if(f){await Promise.race([got,wait(500)]);inside.src=src(f,"-m")}await ir2.move(OPEN,300)};
camera.onclick=()=>snap(true);

// reveal, guides, current rule
const items=$$(".rules .item:not(.fin)");
if(!calm){const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("wait");seen.unobserve(e.target)}}),{rootMargin:"99999px 0px -10% 0px"});
 const dr=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target,i=$("img",b),go=()=>b.classList.add("drawn");dr.unobserve(b);i.complete&&i.naturalWidth?go():i.addEventListener("load",go,{once:true})}),{threshold:.5});
 items.forEach(i=>{i.classList.add("wait");seen.observe(i);dr.observe($(".shot",i))});
 const one=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;one.unobserve(e.target);if(e.target===lens2)ir2.move(OPEN,520).then(k=>k&&wait(160)).then(k=>snap(false));else e.target.classList.add("on")}),{threshold:.4});one.observe($(".sig"));one.observe(lens2)}
document.addEventListener("click",e=>{const b=e.target.closest(".tog");if(!b)return;const off=b.closest(".item").classList.toggle("nog");b.textContent=off?"Show the guide":"Hide the guide";b.setAttribute("aria-pressed",!off)});
const chips=$$(".chips a"),links=$$(".modes li a"),marks=$$(".turn a"),turnG=$(".turn"),rim=$(".dial .b");let dialAt=-1,ang=0;
const setDial=i=>{if(i===dialAt)return;let d=(-36*i-ang)%360;if(d>180)d-=360;if(d<-180)d+=360;ang+=d;dialAt=i;turnG.style.transform=rim.style.transform=`rotate(${ang}deg)`;[links,marks].forEach(l=>l.forEach((a,j)=>a.classList.toggle("on",j===i)))};setDial(0);
links.concat(marks).forEach((a,i)=>{const j=i%10;a.addEventListener("pointerenter",()=>{hold=1e9;setDial(j)});a.addEventListener("focus",()=>setDial(j))});let hold=0;$(".modes").addEventListener("pointerleave",()=>hold=0);
let cur=-1;const chipBox=$(".chips");const setChip=i=>{if(i===cur)return;cur=i;chips.forEach((c,j)=>{c.classList.toggle("on",j===i);j===i?c.setAttribute("aria-current","true"):c.removeAttribute("aria-current")});if(i>=0){const c=chips[i];chipBox.scrollTo({left:c.offsetLeft-(chipBox.clientWidth-c.offsetWidth)/2,behavior:calm?"auto":"smooth"})}};

// a photo that fails on a weak connection is asked for again, twice at most
addEventListener("error",e=>{const i=e.target;if(i.tagName!=="IMG")return;const n=+(i.dataset.again||0);if(n<2){i.dataset.again=n+1;setTimeout(()=>{const s=i.srcset;i.srcset="";i.src=i.src;if(s)i.srcset=s},600*(n+1))}},true);

// viewer
const morph=fn=>{if(!document.startViewTransition||calm)return fn();const t=document.startViewTransition(fn);for(const p of[t.ready,t.finished])p.catch(()=>{})};
const dlg=$("dialog"),stage=$(".stage");let at=0,from=null;
const show=(i,dir=0)=>{at=(i+ALL.length)%ALL.length;const f=ALL[at],{w,h}=PHOTOS[f],old=stage.lastElementChild,im=new Image;
 im.alt=PHOTOS[f].caption;im.width=w;im.height=h;im.style.setProperty("--r",w/h);im.srcset=`${src(f,"-m")} ${wid(f,1200)}w,${src(f)} ${wid(f,2048)}w`;im.sizes=`min(96vw,${Math.round(86*w/h)}vh)`;im.src=src(f);im.style.background=`url(${src(f,"-s")}) center/100% 100% no-repeat`;stage.append(im);
 $(".info .ca").textContent=PHOTOS[f].caption;$(".info .ru").textContent=PHOTOS[f].rule;$(".info .ct").textContent=`${at+1} of ${ALL.length}`;
 if(old){if(dir&&!calm){const o={duration:300,easing:"cubic-bezier(.2,.7,.1,1)",fill:"both"};$$("img",stage).slice(0,-2).forEach(x=>x.remove());old.animate({opacity:[1,0],transform:["none",`translateX(${-dir*8}%)`]},o).finished.then(()=>old.remove()).catch(()=>{});im.animate({opacity:[0,1],transform:[`translateX(${dir*8}%)`,"none"]},o)}else old.remove()}
 for(const d of[1,-1])new Image().src=src(ALL[(at+d+ALL.length)%ALL.length],"-m")};
const openAt=(el,f)=>{from=el;stage.replaceChildren();const th=$("img",el);if(th)th.style.viewTransitionName="photo";
 morph(()=>{if(th)th.style.viewTransitionName="";show(ALL.indexOf(f));dlg.showModal();if(th)stage.lastElementChild.style.viewTransitionName="photo";document.documentElement.style.overflow="hidden"})};
const shut=()=>{morph(()=>{dlg.close();document.documentElement.style.overflow="";from.focus({preventScroll:true})})};
document.addEventListener("click",e=>{const b=e.target.closest(".pic,.cell");if(b)openAt(b,b.dataset.f)});
$(".x").onclick=shut;$(".prev").onclick=()=>show(at-1,-1);$(".next").onclick=()=>show(at+1,1);dlg.oncancel=e=>{e.preventDefault();shut()};
dlg.onkeydown=e=>{if(e.key==="ArrowRight")show(at+1,1);if(e.key==="ArrowLeft")show(at-1,-1)};stage.onclick=e=>{if(e.target===stage)shut()};
let tx=null;dlg.ontouchstart=e=>tx=e.touches.length===1?e.touches[0].clientX:null;dlg.ontouchend=e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>46)show(at+(d<0?1:-1),d<0?1:-1);tx=null};

// menu and long jumps, both through the shutter
const shutEl=$("#shut"),shutter=makeIris(shutEl),menu=$("#menu"),menub=$("#menub"),behind=[$("header"),$("main"),$(".skip")];shutter.put(OPEN);
$$("#menu a").forEach((a,i)=>a.style.setProperty("--n",i));
const closeIris=()=>calm?0:shutter.move(.6,190,k=>k*(2-k)),openIris=()=>calm?shutter.put(OPEN):shutter.move(OPEN,300,k=>k*k*(3-2*k));
let menuOn=false;const setMenu=async on=>{if(on===menuOn)return;menuOn=on;hit(menub,90);menub.setAttribute("aria-expanded",on);menub.setAttribute("aria-label",on?"Close the menu":"Open the menu");behind.forEach(e=>e.inert=on);
 if(on){if(calm)shutter.put(.6);else{const done=await closeIris();if(!done||!menuOn)return}menu.classList.add("on")}else{menu.classList.remove("on")}};
menub.onclick=async()=>{if(menuOn){await setMenu(false);openIris()}else setMenu(true)};
addEventListener("keydown",e=>{if(e.key==="Escape"&&menuOn){menub.click();menub.focus()}});
menu.addEventListener("keydown",e=>{if(e.key!=="Tab")return;const l=$$("a",menu);if(document.activeElement===(e.shiftKey?l[0]:l.at(-1))){e.preventDefault();menub.focus()}});
menub.addEventListener("keydown",e=>{if(e.key==="Tab"&&menuOn){e.preventDefault();const l=$$("a",menu);(e.shiftKey?l.at(-1):l[0]).focus()}});
matchMedia("(min-width:1181px)").addEventListener("change",e=>{if(e.matches&&menuOn){setMenu(false);openIris()}});
document.addEventListener("wheel",e=>{if(menuOn&&!e.target.closest("#menu"))e.preventDefault()},{passive:false});
const jump=async hash=>{const el=$(hash);if(!el)return;const to=()=>hash==="#top"?0:el.getBoundingClientRect().top+scrollY,far=Math.abs(to()-scrollY)>innerHeight*1.3,was=menuOn;
 if(was)await setMenu(false);history.pushState(null,"",hash);
 if(!calm&&!was&&!far)scrollTo({top:to(),behavior:"smooth"});
 else{if(!was)await closeIris();scrollTo({top:to(),behavior:"instant"});y=scrollY;wake();if(!calm)await wait(50);openIris()}
 el.tabIndex=-1;el.focus({preventScroll:true})};
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();jump(a.getAttribute("href"))});

// scroll motion. Positions are measured once and kept, so scrolling never has to ask the browser for layout
const say=$(".say");say.innerHTML=say.textContent.split(" ").map(w=>`<span>${w}</span>`).join(" ");const words=$$("span",say);
const open=$(".open"),stick=$(".stick"),seenBox=$(".seen"),moon=$(".seen img"),title=$(".title"),note=$(".note"),head=$("header"),wrap=$(".rulesw"),modes=$(".modes"),layers=$$(".ly",lens).map(e=>({e,z:+e.dataset.z,th:e.classList.contains("th")})),plateLy=layers[1].e,els=$$(".el",lens),thick=$$(".th .sl",lens),axis=$(".axis");
const finder=$(".finder"),win=$(".win"),sharp=$(".sharp"),hud=$(".hud"),afc=$(".af.c"),need=$(".meter b"),curt=$$(".cur"),ftxt=$(".fin .txt"),bands=$$(".band"),films=$$(".film"),secs=$$(".rule"),cam=$(".cam");
let y=scrollY,last=scrollY,mx=0,my=0,cx=0,cy=0,intro=calm?1:0,introAt=0,G={},M={},fx=[0,0,1],raf=0,before=0,lit=-1,rm=null;
const css=(e,k,v)=>{const c=e._c||(e._c={});if(c[k]!==v)e.style[k]=c[k]=v};
const drawLens=p=>{prog=p;const{vw,vh,lx,ly,rg,D,ry,rx}=G,ez=1-Math.pow(1-intro,3),gap=(1-smooth(clamp(p/.36)))*ez*(1-.3*kick),tilt=(1-smooth(clamp((p-.1)/.32)))*ez,q=clamp((p-.5)/.5),e=smooth(q),far=Math.hypot(vw,vh)/2*1.12,mv=smooth(clamp((p-.1)/.35)),k=Math.exp(mix(mv*.3,Math.log(Math.max(1.35,far/rg)),e)),X=mix(lx,vw/2,mv),Y=mix(ly,vh/2,mv);
 css(lens,"transform",`translate(${(X-lx).toFixed(2)}px,${(Y-ly).toFixed(2)}px) scale(${k.toFixed(4)}) perspective(${G.pers}px) rotateX(${(rx*tilt-cy*7*tilt).toFixed(2)}deg) rotateY(${(ry*tilt+cx*11*tilt).toFixed(2)}deg)`);
 css(lens,"visibility",p>=1?"hidden":"visible");
 for(const l of layers)css(l.e,"transform",`translateZ(${(l.z*D*gap).toFixed(2)}px) scaleZ(${l.th?Math.max(.001,tilt).toFixed(3):1})${l.e===plateLy?` translateX(${(-G.off*D*gap).toFixed(1)}px) scale(${mix(.6,1,gap).toFixed(3)})`:""}`);
 const solid=p<.425;for(const s of thick)css(s,"display",solid?"block":"none");css(layers[2].e,"visibility",solid?"inherit":"hidden");const thru=p>=.475;css(plateLy,"visibility",thru?"hidden":"inherit");css(seenBox,"visibility",thru?"visible":"hidden");css(axis,"opacity",gap.toFixed(2));els.forEach(x=>{css(x,"opacity",(p<.4?1:clamp(1-(p-.4)/.08)).toFixed(2));css(x,"display",p<.48?"block":"none")});
 if(p>.3||rm!==null&&rm>.3){if(ir1.busy)ir1.stop();ir1.put(p<.36?REST:p<.46?mix(REST,3,(p-.36)/.1):p<.5?3:mix(3,OPEN,clamp((p-.5)/.14)))}rm=p;
 if(thru){css(seenBox,"clipPath",`circle(${(rg*k*1.004).toFixed(1)}px at ${X.toFixed(1)}px ${Y.toFixed(1)}px)`);
 const s0=2*rg*1.35/1010,s1=Math.max(s0,Math.min(vh/760,vw/850)),s=mix(s0,s1,e),py=mix(935,vh>vw?1000:920,e),px=mix(508,500,e);css(moon,"transform",`translate(${(X-px*s).toFixed(1)}px,${(Y-py*s).toFixed(1)}px) scale(${s.toFixed(4)})`)}
 css(title,"opacity",clamp(1-p*3.4).toFixed(3));css(title,"transform",`translateY(${(-p*90).toFixed(1)}px)`);css(title,"visibility",p>.3?"hidden":"visible");css(note,"opacity",clamp((p-.84)/.12).toFixed(3))};
// when the width changes (a phone is turned, a window is dragged) the same photo stays in view
const marksAt=[open,$(".words"),modes,...$$(".rh"),finder,...items,$(".roll"),$(".about"),$(".contact")];
const size=()=>{const old=M.marks,was=G,at=y;measure();if(!old||was.vw===G.vw||at<2)return;
 const mid=at+was.vh/2,away=m=>Math.max(m.t-mid,mid-m.b,0),i=old.reduce((b,m,k)=>away(m)<away(old[b])?k:b,0),a=old[i],b=M.marks[i],pin=marksAt[i]===open||marksAt[i]===finder;
 const to=pin?b.t+clamp((at-a.t)/(a.h-was.vh))*(b.h-G.vh):b.t+(mid-a.t)/a.h*b.h-G.vh/2;
 scrollTo({top:to,behavior:"instant"});y=last=scrollY;measure()};
const measure=()=>{const s=scrollY,box=e=>{const r=e.getBoundingClientRect();return{t:r.top+s,h:r.height,b:r.bottom+s}},tall=stick.clientHeight>stick.clientWidth;
 G={vw:stick.clientWidth,vh:stick.clientHeight,D:lens.offsetWidth,lx:lens.offsetLeft+lens.offsetWidth/2,ly:lens.offsetTop+lens.offsetHeight/2,rg:lens.offsetWidth*.31,ry:tall?38:46,rx:tall?-27:-12,off:tall?.1:.3,pers:Math.round(lens.offsetWidth*4.2)};
 css(cam,"transform","none");M={vh:G.vh,open:box(open),say:box(say),wrap:box(wrap),modes:box(modes),finder:box(finder),cam:box(cam),bands:bands.map(b=>box(b)),secs:secs.map(b=>box(b).t),marks:marksAt.map(b=>box(b)),films:films.map(b=>({...box(b),run:Math.max(0,b.scrollWidth-G.vw)}))};
 const f=$(".fin"),W=win.offsetWidth,H=win.offsetHeight;fx=[f.clientWidth/2-(win.offsetLeft+W/2),f.clientHeight/2+8-(win.offsetTop+H/2),Math.max(1,Math.min(f.clientWidth*.92/W,(f.clientHeight-84)/H))];drawLens(calm?0:clamp(y/Math.max(1,M.open.h-G.vh)));wake()};
const near=r=>r.b-y>-100&&r.t-y<M.vh+100;
const tick=now=>{raf=0;const vh=M.vh,s=scrollY,dt=Math.min(50,now-before);before=now;const pull=1-Math.exp(-dt/55);
 y+=(s-y)*pull;if(Math.abs(s-y)<.4||calm)y=s;cx+=(mx-cx)*pull*.6;cy+=(my-cy)*pull*.6;if(Math.abs(mx-cx)+Math.abs(my-cy)<.002){cx=mx;cy=my}
 kick=kick<.01?0:kick*Math.exp(-dt/70);if(introAt&&intro<1)intro=clamp((now-introAt)/1000);
 const top=M.wrap.t-s,inR=top<=70&&M.wrap.b-s>60;if(inR!==G.inR){G.inR=inR;document.body.classList.toggle("inr",inR)}
 if(inR)head.classList.add("away");else if(Math.abs(s-last)>6||s<vh*.5)head.classList.toggle("away",s>last&&s>vh*.5);const gone=!inR&&!menuOn&&head.classList.contains("away");if(gone!==G.gone){G.gone=gone;document.body.classList.toggle("gone",gone)}if(Math.abs(s-last)>6)last=s;
 let c=-1;if(inR)M.secs.forEach((t,i)=>{if(t-s<vh*.5)c=i});setChip(c);
 if(near(M.modes)&&!hold)setDial(Math.round(clamp((vh*.75-M.modes.t+y)/(M.modes.h+vh*.1))*9));
 if(!calm){
  if(y<M.open.b+50)drawLens(clamp(y/Math.max(1,M.open.h-vh)));
  if(near(M.say)){const n=Math.ceil(clamp((vh*.86-M.say.t+y)/(vh*.3+M.say.h*.6))*words.length);if(n!==lit){lit=n;words.forEach((w,i)=>w.classList.toggle("on",i<n))}}
  M.bands.forEach((r,i)=>{if(near(r))css(bands[i].firstChild,"transform",`translate3d(${(-(vh-r.t+y)*.55-120).toFixed(1)}px,0,0)`)});
  M.films.forEach((r,i)=>{if(near(r)){const q=clamp((vh*.95-r.t+y)/(vh*.95+r.h*.4));css(films[i],"transform",`translate3d(${(-(i?1-q:q)*r.run).toFixed(1)}px,0,0)`)}});
  if(near(M.cam))css(cam,"transform",`translate3d(0,${(((M.cam.t-y+M.cam.h/2)/vh-.5)*-24).toFixed(1)}px,0)`);
  if(near(M.finder)){const p=(y-M.finder.t)/(M.finder.h-vh),f=clamp((p+.03)/.4),w=(1-f)*Math.cos(f*9),z=1-smooth(clamp((p-.55)/.22));
   css(sharp,"opacity",smooth(clamp(f*1.05)).toFixed(3));css(need,"transform",`translateX(${(w*84).toFixed(1)}px)`);css(afc,"transform",`scale(${(1+(1-f)*.45).toFixed(3)})`);css(afc,"borderColor",f>=1?"#a7a2ff":"#fff");
   const k=clamp(1-Math.abs(p-.49)/.07);curt.forEach((e,i)=>css(e,"transform",`translateY(${((i?1:-1)*(1-smooth(k))*100).toFixed(1)}%)`));css(hud,"opacity",p>.49?"0":"1");css(win,"transform",`translate(${(fx[0]*z).toFixed(1)}px,${(fx[1]*z).toFixed(1)}px) scale(${mix(1,fx[2],z).toFixed(4)})`);css(ftxt,"opacity",clamp((p-.7)/.1).toFixed(2));css(ftxt,"visibility",p>.68?"visible":"hidden");win.classList.toggle("drawn",p>.72)}
 }
 if(y!==s||cx!==mx||cy!==my||kick||introAt&&intro<1)wake()};
addEventListener("scroll",wake,{passive:true});addEventListener("pointermove",e=>{if(e.pointerType==="mouse"&&scrollY<M.open.b){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;wake()}},{passive:true});
addEventListener("resize",size);addEventListener("load",size);document.fonts?.ready.then(size);new ResizeObserver(size).observe(document.body);size();
if(!calm)plate.decode().catch(()=>{}).then(()=>{introAt=performance.now()+120;wake()});
}
