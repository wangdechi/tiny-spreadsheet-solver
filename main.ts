import*as fs from'node:fs'
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output'
const V0={e:'#VALUE!'},V1={e:'#DIV/0!'},V2={e:'#NUM!'},V3={e:'#N/A'},V4={e:'#REF!'},V5={e:'#NAME?'},V6={e:'#CIRC!'}
const _n='number',_s='string',_b='boolean'
const W0=Date.UTC(1899,11,30)
function X(e){throw e}
function U(v){if(typeof v==_n)return v;if(typeof v==_b)return v?1:0;if(v===null)return 0;let t=v.trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/.test(t))X(V0);return t.endsWith('%')?+t.slice(0,-1)/100:+t}
function T(v){if(typeof v==_s)return v;if(v===null)return'';if(typeof v==_b)return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15))}
function G(v){if(typeof v!=_s)return !!v;let l=v.toLowerCase();if(l=='true'||l=='false')return l=='true';X(V0)}
function rk(v){return typeof v==_n?0:typeof v==_s?1:2}
function Q(a,b){if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}if(x<2)return a<b?-1:a>b?1:0;return a===b?0:a?1:-1}
let S='',P=0
const B=[['<=','>=','<>','=','<','>'],'&','+-','*/','^']
function sk(){while(S[P]==' ')P++}
function px(d){if(d>4)return pp();let l=px(d+1);for(;;){sk();let o='';for(let q of B[d])if(S.startsWith(q,P)){o=q;break}if(!o)break;P+=o.length;let r=px(d+1);l=[o,l,r]}return l}
function pp(){sk();let c=S[P],e;if(c=='-'||c=='+'){P++;e=pp();if(c=='-')e=['~',e]}else e=pr();sk();while(S[P]=='%'){P++;e=['%',e];sk()}return e}
function rf(){let m=S.slice(P).match(/^\$?([A-Za-z])\$?(\d+)/);if(!m)return null;P+=m[0].length;return[(m[1].charCodeAt(0)&31)-1,+m[2]]}
function pr(){sk();let c=S[P],m=S.slice(P).match(/^\d+(\.\d+)?/)
if(m){P+=m[0].length;return['n',+m[0]]}
if(c=='"'){let m=S.slice(P).match(/^"((?:""|[^"])*)"/);P+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
if(c=='('){P++;let e=px(0);sk();P++;return e}
let r=rf()
if(r){sk();if(S[P]==':'){P++;let q=rf();return['R',Math.min(r[0],q[0]),Math.min(r[1],q[1]),Math.max(r[0],q[0]),Math.max(r[1],q[1])]}return['r',r[0],r[1]]}
m=S.slice(P).match(/^[A-Za-z]+/);let w=(m?m[0]:'').toUpperCase();P+=w.length;sk()
if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE']
if(S[P]=='('){P++;let A=[];sk();if(S[P]!=')'){for(;;){A.push(px(0));sk();if(S[P]!=',')break;P++}}sk();P++;return['f',w,...A]}
return['N']}
const D=new Map(),L=[]
function g(k){let e=D.get(k)||{v:null};if(e.a===undefined)return e.v;if(e.c)X(V6);if(e.m!==undefined)return e.m;return e.m=K(e.a)}
function sy(f){try{return f()}catch{}}
function o(n){if(n[0]=='r')return[n[1]*1000+n[2]];if(n[0]=='R'){let a=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)a.push(c*1000+r);return a}return null}
function k(v,s,ty){let b=-1;for(let i=0;i<s.length;i++){let x=sy(()=>g(s[i]));if(typeof x!=typeof v)continue;let c=Q(v,x);if(ty==0){if(c==0)return i}else{if(ty==1?c>=0:c<=0)b=i;else break}}return b}
function j(n){return Math.trunc(U(K(n)))}
function A(a,mo){let s=0,c=0,mn=1/0,mx=-1/0;function h(v){if(typeof v==_n){if(mo<2){s+=v;if(!isFinite(s))X(V2)}c++;mn=v<mn?v:mn;mx=v>mx?v:mx}}for(let q of a){let cs=o(q);if(cs){for(let y of cs)h(g(y))}else h(U(K(q)))}if(mo==1){if(c==0)X(V1);return s/c}return mo==2?c==0?0:mn:mo==3?c==0?0:mx:s}
function N(a){let c=0;for(let q of a){let cs=o(q);if(cs){for(let y of cs)if(typeof sy(()=>g(y))==_n)c++}else{let v=sy(()=>K(q));if(typeof v==_n||typeof v==_b)c++;else if(typeof v==_s){try{U(v);c++}catch{}}}}return c}
function Z(a){let s='';for(let q of a){let cs=o(q);if(cs){for(let y of cs)s+=T(g(y))}else s+=T(K(q))}return s}
function ar(a,lo,hi){if(a.length<lo||a.length>hi)X(V0)}
function rg(t){if(t[0]!='r'&&t[0]!='R')X(V0)}
function F(f,a){
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){ar(a,1,99);return A(a,['SUM','AVERAGE','MIN','MAX'].indexOf(f))}
if(f=='COUNT'){ar(a,1,99);return N(a)}
if(f=='CONCAT'){ar(a,1,99);return Z(a)}
if(f=='IF'){ar(a,2,3);return G(K(a[0]))?K(a[1]):K(a[2]||['b',false])}
if(f=='VLOOKUP'){ar(a,3,4);let v=K(a[0]);if(v===null)X(V3);let t=a[1];rg(t);let cn=j(a[2]),ap=a.length<4?true:G(K(a[3]));if(cn<1)X(V0);let w=t[0]=='r'?1:t[3]-t[1]+1;if(cn>w)X(V4);let s=o(t).filter((_,i)=>i%w==0),i=k(v,s,ap?1:0);if(i<0)X(V3);return g((t[1]+cn-1)*1000+(t[2]+i))}
if(f=='INDEX'){ar(a,2,3);let t=a[0];rg(t);let h=t[0]=='r'?1:t[4]-t[2]+1,w=t[0]=='r'?1:t[3]-t[1]+1,rn=j(a[1]),cn=1;if(a.length==3)cn=j(a[2]);else if(h==1&&w>1){cn=rn;rn=1}if(rn<1||cn<1)X(V0);if(rn>h||cn>w)X(V4);return g((t[1]+cn-1)*1000+(t[2]+rn-1))}
if(f=='MATCH'){ar(a,2,3);let v=K(a[0]);if(v===null)X(V3);let t=a[1];rg(t);let ty=1;if(a.length==3)ty=Math.sign(j(a[2]));if(t[0]=='R'&&t[4]>t[2]&&t[3]>t[1])X(V3);let i=k(v,o(t),ty);if(i<0)X(V3);return i+1}
if(f=='LEFT'||f=='RIGHT'){ar(a,1,2);let s=T(K(a[0])),n=1;if(a.length==2)n=j(a[1]);if(n<0)X(V0);return f=='LEFT'?s.slice(0,n):n==0?'':s.slice(-n)}
if(f=='LEN'){ar(a,1,1);return T(K(a[0])).length}
if(f=='DATE'){ar(a,3,3);let y=j(a[0]),m=j(a[1]),d=j(a[2]);if(y<1900||y>9999)X(V2);let s=Math.round((Date.UTC(y,m-1,d)-W0)/864e5);if(s<61||s>2958465)X(V2);return s}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){ar(a,1,1);let x=Math.floor(U(K(a[0])));if(x<61||x>2958465)X(V2);let d=new Date(W0+x*864e5);return{YEAR:d.getUTCFullYear(),MONTH:d.getUTCMonth()+1,DAY:d.getUTCDate()}[f]}
X(V5)}
function K(n){let t=n[0]
if('nsb'.includes(t))return n[1]
if(t=='N')X(V5)
if(t=='r')return g(n[1]*1000+n[2])
if(t=='R')X(V0)
if(t=='%')return U(K(n[1]))/100
if(t=='~')return -U(K(n[1]))
if(t=='f')return F(n[1],n.slice(2))
let l=K(n[1]),r=K(n[2])
if(t=='&')return T(l)+T(r)
if(t[0]=='='||t[0]=='<'||t[0]=='>'){let c=Q(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[t]}
let a=U(l),b=U(r),x
if(t=='/'){if(b==0)X(V1);x=a/b}else if(t=='^'){if(a==0&&b==0)X(V2);if(a==0&&b<0)X(V1);x=Math.pow(a,b)}else x={'+':a+b,'-':a-b,'*':a*b}[t]
if(!isFinite(x))X(V2);return x}
function u(n,s){if(!Array.isArray(n))return s;if(n[0]=='r'){let k=n[1]*1000+n[2];if(D.get(k)?.a)s.add(k);return s}if(n[0]=='R'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let k=c*1000+r;if(D.get(k)?.a)s.add(k)}return s}for(let i=1;i<n.length;i++)u(n[i],s);return s}
function fm(v){if(v===null)return'0';if(typeof v=='object')return v.e;if(typeof v==_n)return ''+v;if(typeof v==_s)return JSON.stringify(v);return v?'TRUE':'FALSE'}
for(let id of fs.readdirSync(I).sort()){
let ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');ls.pop()
D.clear();L.length=0
for(let ln of ls){let[ref,ct]=ln.split('\t'),col=ref.charCodeAt(0)-65,row=+ref.slice(1),k=col*1000+row
if(ct[0]=='='){S=ct.slice(1);P=0;let a=px(0);D.set(k,{a});L.push([k,ref]);continue}
let v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;D.set(k,{v})}
for(let q of L){let k=q[0],e=D.get(k),seen=new Set(),st=[...u(e.a,new Set())];while(st.length){let x=st.pop();if(x==k){e.c=1;break}if(seen.has(x))continue;seen.add(x);st.push(...u(D.get(x).a,new Set()))}}
let out=''
for(let q of L){let v;try{v=g(q[0])}catch(w){v=w.e?w:V0}out+=q[1]+'\t'+fm(v)+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
