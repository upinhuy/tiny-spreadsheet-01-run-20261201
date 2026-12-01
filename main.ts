import fs from'node:fs';
const V='#VALUE!',W='#N/A',X='#NUM!',D='#DIV/0!',R='#REF!',Q='#NAME?';
const E=c=>({e:c}),isE=v=>v&&v.e,TH=e=>{throw e},fin=x=>isFinite(x)?x:TH(E(X));
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,u;
const isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const N=v=>isN(v)?v:v===null?0:isB(v)?v?1:0:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:TH(E(V));
const T=v=>isS(v)?v:v===null?'':isB(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>isB(v)?v:v===null?false:isN(v)?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:TH(E(V));
const rk=v=>isN(v)?0:isS(v)?1:2;
const df=v=>isN(v)?0:isS(v)?'':false;
const ord=(a,b)=>{a??=df(b);b??=df(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return (a>b)-(a<b);};
const TR=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tok(s){const o=[];for(const q of s.matchAll(TR)){if(q[1])o.push(['l',+q[1]]);else if(q[2])o.push(['l',q[2].slice(1,-1).replaceAll('""','"')]);else if(q[3]){const p=q[3].replaceAll('$','').split(':'),x=cc(p[0]),y=cc(p[1]||p[0]);o.push(['g',Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1])])}else if(q[4])o.push(['w',q[4].toUpperCase()]);else o.push(['o',q[5]])}return o}
let TT=[],II=0,RF=[];
const isO=v=>TT[II]?.[0]=='o'&&TT[II][1]==v,ex=v=>{if(!isO(v))throw 0;II++};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function e(n){let a,b,t;if(isO('-')|isO('+'))a=['u',TT[II++][1],e(6)];else a=pr();while(isO('%')){II++;a=['p',a]}while((t=TT[II])&&t[0]=='o'&&(b=BP[t[1]])>=n){II++;a=['b',t[1],a,e(b+1)]}return a}
function pr(){const t=TT[II++];if(!t)throw 0;if(t[0]=='l')return t;if(t[0]=='g'){RF.push(t);return t}
if(t[0]=='w'){if(isO('(')){II++;const a=[];if(!isO(')'))for(;;){a.push(e(1));if(!isO(','))break;II++}ex(')');return['f',t[1],a]}return t[1]=='TRUE'?['l',true]:t[1]=='FALSE'?['l',false]:['w',t[1]]}
if(t[1]=='('){const x=e(1);ex(')');return x}throw 0}

let at=[];
function sheet(w){at=[];const fs=[];for(const s of w.split('\n')){const t=s.indexOf('\t');if(t<1)continue;const d=s.slice(0,t),c=d.charCodeAt(0)-64,r=+d.slice(1),x={d,c,r};at[r*32+c]=x;const y=s.slice(t+1);if(y[0]=='='){x.f=1;try{TT=tok(y.slice(1));II=0;RF=[];x.a=e(1);x.rf=RF}catch{x.a=['l',E(V)];x.rf=[]}fs.push(x)}else x.v=y[0]=="'"?y.slice(1):y=='TRUE'?true:y=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(y)?+y:y}for(const x of fs){x.p=[];for(const q of x.rf)for(const g of fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])x.p.push(g)}for(const x of fs){const u=[...x.p];let z=0;while(u.length){const y=u.pop();if(y===x){z=1;break}if(y.s!=x){y.s=x;u.push(...y.p)}}x.z=z}return fs.map(c=>(m=val(c.c,c.r),c.d+'\t'+(isE(m)?m.e:isB(m)?m?'TRUE':'FALSE':isS(m)?JSON.stringify(m):''+m))).join('\n')}
function val(c,r){const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.z)return E('#CIRC!');if(x.v!==void 0)return x.v;try{return x.v=(m=ev(x.a))===null?0:m}catch(e){return x.v=e}}
const co=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const lk=(v,l,t)=>{let r=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=ord(v,x);if(t===0){if(o===0)return i}else{if(o*t<0)break;r=i}}return r};
const wn=(a,i)=>Math.trunc(N(ev(a[i])));
const ok=(a,l,h)=>a.length>=l&&a.length<=h;
const side=(a,l)=>{if(!ok(a,1,2))throw E(V);const s=T(ev(a[0]));let n=1;if(a.length>1)n=wn(a,1);if(n<0)throw E(V);return l?s.slice(0,n):n===0?'':s.slice(-n)};
const part=(a,k)=>{if(!ok(a,1,1))throw E(V);let n=N(ev(a[0]));if((n=Math.floor(n))<61||n>2958465)throw E(X);return +new Date((n-25569)*864e5).toJSON().split(/[-T]/)[k]};
const G=(a,f)=>{const o=[];for(const x of a){if(x[0]=='g'){for(const v of co(x)){if(isE(v))throw v;if(isN(v))o.push(v)}}else o.push(N(ev(x)))}return f(o)};
const U={
SUM:a=>G(a,n=>fin(n.reduce((x,y)=>x+y,0))),
AVERAGE:a=>G(a,n=>n.length?fin(n.reduce((x,y)=>x+y,0)/n.length):TH(E(D))),
MIN:a=>G(a,n=>n.length?Math.min(...n):0),
MAX:a=>G(a,n=>n.length?Math.max(...n):0),
COUNT:a=>{let n=0;for(const x of a){if(x[0]=='g'){for(const v of co(x))if(isN(v))n++}else{let v=null;try{v=ev(x)}catch{}if(isN(v)||isB(v)||isS(v)&&NR.test(v))n++}}return n},
IF:a=>{if(!ok(a,2,3))throw E(V);return ev(a[(m=B(ev(a[0])))?1:2]||['l',false])},
VLOOKUP:a=>{if(!ok(a,3,4))throw E(V);const v=ev(a[0]);if(v===null)throw E(W);const t=a[1];if(t[0]!='g')throw E(V);const c=wn(a,2);const p=B(ev(a[3]||['l',true]));if(c<1||c>t[3]-t[1]+1)throw E(c<1?V:R);const i=lk(v,co(['g',t[1],t[2],t[1],t[4]]),p?1:0);if(i<0)throw E(W);return val(t[1]+c-1,t[2]+i)},
INDEX:a=>{if(!ok(a,2,3))throw E(V);const t=a[0];if(t[0]!='g')throw E(V);let r=wn(a,1);let c=1;if(a.length==3)c=wn(a,2);else if(t[2]==t[4]&&t[3]>t[1])c=r,r=1;if(r<1||c<1||r>t[4]-t[2]+1||c>t[3]-t[1]+1)throw E(r<1||c<1?V:R);return val(t[1]+c-1,t[2]+r-1)},
MATCH:a=>{if(!ok(a,2,3))throw E(V);const v=ev(a[0]);if(v===null)throw E(W);const t=a[1];if(t[0]!='g')throw E(V);let y=1;if(a.length>2)y=wn(a,2);if(t[2]!=t[4]&&t[3]!=t[1])throw E(W);const i=lk(v,co(t),Math.sign(y));if(i<0)throw E(W);return i+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]=='g'?co(x):[ev(x)]){if(isE(v))throw v;s+=T(v)}return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(!ok(a,1,1))throw E(V);return T(ev(a[0])).length},
DATE:a=>{if(!ok(a,3,3))throw E(V);const p=a.map((_,i)=>wn(a,i));if(p[0]<1900||p[0]>9999)throw E(X);const o=p[0]*12+p[1]-1,y=Math.floor(o/12),q=y>=0&&y<100?400:0,s=Date.UTC(y+q,o-y*12,1)/864e5+p[2]+25568-(q?146097:0);if(s<61||s>2958465)throw E(X);return s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)};
function ev(t){switch(t[0]){case 'l':return t[1];case 'g':if(isE(m=t[1]==t[3]&&t[2]==t[4]?val(t[1],t[2]):E(V)))throw m;return m;case 'w':throw E(Q);case 'u':return t[1]=='+'?ev(t[2]):(m=N(ev(t[2])),m===0?0:-m);case 'p':return N(ev(t[1]))/100;case 'f':if(!Object.hasOwn(U,t[1]))throw E(Q);if(isE(m=U[t[1]](t[2])))throw m;return m;default:return bn(t[1],t[2],t[3])}}
function bn(o,a,b){a=ev(a);b=ev(b);if(o=='&')return T(a)+T(b);if('=<>'.includes(o[0])){const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o[0]=='<'?c<=(o[1]?0:-1):c>=(o[1]?0:1)}const x=N(a),y=N(b);return o=='/'?y?fin(x/y):TH(E(D)):o=='^'?x?(m=x**y)!=m?TH(E(X)):fin(m):y?y<0?TH(E(D)):0:TH(E(X)):fin(o=='+'?x+y:o=='-'?x-y:x*y)}
for(let i=1;i<=10;i++){const id='i'+('00'+i).slice(-3);let w;try{w=''+fs.readFileSync('/input/'+id+'/workbook.txt')}catch{continue}const o='/output/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',sheet(w))}
