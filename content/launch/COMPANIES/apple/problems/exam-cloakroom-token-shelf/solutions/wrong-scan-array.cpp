// hash map + plain array, scanned only at COUNT and at a PUT into a full room
#include <bits/stdc++.h>
using namespace std;
struct Bag{int end,use,token,bag,d;};
int main(){ios::sync_with_stdio(false);cin.tie(0);int C,q,uses=0;cin>>C>>q;vector<Bag>a;unordered_map<int,int>at;
auto drop=[&](int i){at.erase(a[i].token);if(i+1<(int)a.size()){a[i]=a.back();at[a[i].token]=i;}a.pop_back();};
auto sweep=[&](int t){for(int i=0;i<(int)a.size();){if(a[i].end<=t)drop(i);else i++;}};
while(q--){string op;int t,k;cin>>op>>t;if(op=="COUNT"){sweep(t);cout<<a.size()<<'\n';continue;}cin>>k;
auto f=at.find(k);if(f!=at.end()&&a[f->second].end<=t){drop(f->second);f=at.end();}
if(op=="PUT"){int b,d;cin>>b>>d;if(f!=at.end()){a[f->second]={t+d,++uses,k,b,d};cout<<"OK\n";continue;}
 int victim=0;if((int)a.size()==C){sweep(t);if((int)a.size()==C){int best=0;for(int i=1;i<C;i++)if(a[i].end<a[best].end||(a[i].end==a[best].end&&a[i].use<a[best].use))best=i;victim=a[best].token;drop(best);}}
 at[k]=a.size();a.push_back({t+d,++uses,k,b,d});if(victim)cout<<"OUT "<<victim<<'\n';else cout<<"OK\n";}
else if(f==at.end())cout<<"NONE\n";else if(op=="GET"){Bag&x=a[f->second];x.end=t+x.d;x.use=++uses;cout<<x.bag<<'\n';}else{cout<<a[f->second].bag<<'\n';drop(f->second);}}}
