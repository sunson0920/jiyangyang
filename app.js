/* ====== CONFIG: edit chain / ca / ticker / socials here ====== */
const CONFIG={
  chain:"bsc",                 // "bsc" | "eth" | "base" | "sol"
  ca:"0xd4df8a0ef60772d15e3277d2a9e8eb93320fafa3",
  ticker:"$吉羊羊",
  socials:{ x:"https://x.com/JIYangYang_BSC", telegram:"", website:"" },
  starPost:"https://x.com/JIYangYang_BSC/status/2131703894254498043",
  presets:{
    bsc:{ name:"BNB Chain", native:"BNB", dex:"PancakeSwap", buy:ca=>"https://pancakeswap.finance/swap?outputCurrency="+ca, chart:ca=>"https://dexscreener.com/bsc/"+ca, explorer:ca=>"https://bscscan.com/token/"+ca },
    eth:{ name:"Ethereum", native:"ETH", dex:"Uniswap", buy:ca=>"https://app.uniswap.org/swap?chain=mainnet&outputCurrency="+ca, chart:ca=>"https://dexscreener.com/ethereum/"+ca, explorer:ca=>"https://etherscan.io/token/"+ca },
    base:{ name:"Base", native:"ETH", dex:"Uniswap", buy:ca=>"https://app.uniswap.org/swap?chain=base&outputCurrency="+ca, chart:ca=>"https://dexscreener.com/base/"+ca, explorer:ca=>"https://basescan.org/token/"+ca },
    sol:{ name:"Solana", native:"SOL", dex:"Jupiter", buy:ca=>"https://jup.ag/swap/SOL-"+ca, chart:ca=>"https://dexscreener.com/solana/"+ca, explorer:ca=>"https://solscan.io/token/"+ca }
  }
};
const P=CONFIG.presets[CONFIG.chain]||CONFIG.presets.bsc, CA=CONFIG.ca;
const $$=s=>document.querySelectorAll(s);
$$(".js-ca").forEach(e=>e.textContent=CA);
$$(".js-ticker").forEach(e=>e.textContent=CONFIG.ticker);
$$(".js-chain").forEach(e=>e.textContent=P.name);
$$(".js-native").forEach(e=>e.textContent=P.native);
$$(".js-dexname").forEach(e=>e.textContent=P.dex);
$$(".js-buy").forEach(e=>e.href=P.buy(CA));
$$(".js-chart").forEach(e=>e.href=P.chart(CA));
$$(".js-explorer").forEach(e=>e.href=P.explorer(CA));
$$(".js-x").forEach(e=>e.href=CONFIG.socials.x);
$$(".js-starpost").forEach(e=>e.href=CONFIG.starPost);
const soc=document.getElementById("socials");
[["𝕏 Twitter",CONFIG.socials.x],["Telegram",CONFIG.socials.telegram],["Website",CONFIG.socials.website],["Chart",P.chart(CA)],["Buy",P.buy(CA)]].forEach(([t,u])=>{if(!u)return;const a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";a.textContent=t;soc.appendChild(a)});
const toast=document.getElementById("toast");
$$(".js-copy").forEach(b=>b.onclick=()=>{navigator.clipboard?.writeText(CA);toast.classList.add("on");setTimeout(()=>toast.classList.remove("on"),1400)});

/* floaters */
const fl=document.getElementById("floaters"),icons=["🏮","🪙","🔔","☁️","🧨","🐏","✨","🏮","🪙"];
for(let i=0;i<22;i++){const s=document.createElement("span");s.textContent=icons[i%icons.length];s.style.left=Math.random()*100+"%";s.style.setProperty("--s",(18+Math.random()*26)+"px");s.style.setProperty("--d",(16+Math.random()*18)+"s");s.style.setProperty("--dl",(-Math.random()*30)+"s");s.style.setProperty("--r",(Math.random()*360-180)+"deg");fl.appendChild(s)}

/* zodiac ring */
const Z=["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"];
const ring=document.getElementById("zodiacRing");
function placeRing(){const R=ring.offsetWidth/2-ring.offsetWidth*0.075;ring.innerHTML="";Z.forEach((z,i)=>{const s=document.createElement("span");s.textContent=z;if(z==="羊")s.className="yang";const a=i/12*2*Math.PI-Math.PI/2;s.style.transform="translate("+Math.cos(a)*R+"px,"+Math.sin(a)*R+"px)";ring.appendChild(s)})}
placeRing();addEventListener("resize",placeRing);

/* marquee */
const mqItems=["吉羊羊","2027 丁未羊年","一只不一样的羊","生肖十二载","文化再新生","志在星海",CONFIG.ticker,"羊年大吉","东方有吉羊"];
const mq=document.getElementById("marquee");mq.innerHTML=(mqItems.map(t=>"<span>"+t+" 🐏</span>").join("")).repeat(2);

/* tiles assemble */
const tiles=document.getElementById("tiles"),N=6,T=[];
for(let r=0;r<N;r++)for(let c=0;c<N;c++){const d=document.createElement("div");d.style.left=c*100/N+"%";d.style.top=r*100/N+"%";d.style.backgroundPosition=(c*100/(N-1))+"% "+(r*100/(N-1))+"%";d._x=(Math.random()-.5)*900;d._y=(Math.random()-.5)*900;d._r=(Math.random()-.5)*540;tiles.appendChild(d);T.push(d)}
const asm=document.getElementById("assemble"),bar=document.getElementById("assembleBar");
function onScroll(){const r=asm.getBoundingClientRect();let p=(-r.top)/(r.height-innerHeight);p=Math.min(1,Math.max(0,p*1.25));const e=1-Math.pow(1-p,3);
T.forEach(d=>{const k=1-e;d.style.transform="translate("+d._x*k+"px,"+d._y*k+"px) rotate("+d._r*k+"deg) scale("+(1-k*.4)+")";d.style.opacity=.25+e*.75});
bar.style.width=(p*100)+"%";tiles.classList.toggle("done",p>=1)}
addEventListener("scroll",onScroll,{passive:true});onScroll();

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
$$(".chap,.persona,.bento figure,.game,.tk-card,.donut-card,.steps li,.banner-band img").forEach(el=>{el.classList.add("reveal");io.observe(el)});

/* spin the zodiac — always 羊 in 2027 */
const sw=document.getElementById("sw");
sw.style.background="conic-gradient("+Z.map((z,i)=>(i%2?"#8E0E0B":"#1b120a")+" "+(i*30)+"deg "+((i+1)*30)+"deg").join(",")+")";
Z.forEach((z,i)=>{const s=document.createElement("span");s.textContent=z;const a=(i*30+15)*Math.PI/180-Math.PI/2;const R=118;s.style.transform="translate("+Math.cos(a)*R*(sw.offsetWidth/300||1)+"px,"+Math.sin(a)*R*(sw.offsetWidth/300||1)+"px)";if(z==="羊")s.style.color="#FFD35A";sw.appendChild(s)});
let rot=0,spins=0;const lines=["又是羊！2027 本来就是羊年 🐏","还是羊。天机：明年也……算了，今年是羊。","羊！不管鹰派鸽派，转出来都是羊派。","羊羊羊！转盘已被吉羊羊收买 🤫","羊。本羊掐指一算，你会再转一次。"];
document.getElementById("spinBtn").onclick=()=>{const target=7*30+15;rot+=1440+((360-target)-(rot%360)+360)%360+(Math.random()*16-8);sw.style.transform="rotate("+rot+"deg)";const res=document.getElementById("spinRes");res.textContent="转转转……";setTimeout(()=>{res.textContent=lines[spins++%lines.length]},4300)};

/* headbutt the bears */
const field=document.getElementById("field"),H=[];for(let i=0;i<9;i++){const h=document.createElement("div");h.className="hole";field.appendChild(h);H.push(h)}
let score=0,time=20,running=false,timer,popper,best=+localStorage.getItem("jyyBest")||0;document.getElementById("best").textContent=best;
H.forEach(h=>h.onclick=()=>{if(!running||!h.dataset.bear)return;score++;h.dataset.bear="";h.innerHTML="💥";h.classList.add("hit");setTimeout(()=>{h.innerHTML="";h.classList.remove("hit")},250);document.getElementById("score").textContent=score});
function pop(){H.forEach(h=>{if(h.dataset.bear&&Math.random()<.45){h.dataset.bear="";h.innerHTML=""}});const h=H[Math.floor(Math.random()*9)];if(!h.dataset.bear){h.dataset.bear="1";h.innerHTML='<span class="bear">'+(Math.random()<.15?"📉":"🐻")+"</span>"}}
document.getElementById("gameBtn").onclick=e=>{if(running)return;running=true;score=0;time=20;document.getElementById("score").textContent=0;e.target.textContent="顶！顶！顶！";
popper=setInterval(pop,550);timer=setInterval(()=>{time--;document.getElementById("time").textContent=time;if(time<=0){clearInterval(timer);clearInterval(popper);running=false;H.forEach(h=>{h.dataset.bear="";h.innerHTML=""});if(score>best){best=score;localStorage.setItem("jyyBest",best);document.getElementById("best").textContent=best}
e.target.textContent=score>=20?"🐏 领头羊! 再来":score>=10?"吉! 再来一局":"熊还在… 再顶"}},1000)};