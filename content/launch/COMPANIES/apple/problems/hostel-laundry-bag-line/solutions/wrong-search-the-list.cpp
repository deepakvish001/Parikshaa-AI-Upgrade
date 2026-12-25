// the line as a plain vector, searched from the front on every event
#include <bits/stdc++.h>
using namespace std;
int main(){ios::sync_with_stdio(false);cin.tie(0);int n,L;cin>>n>>L;vector<pair<int,long long>>a;
while(n--){int k,s,c;cin>>k>>s>>c;size_t i=0;while(i<a.size()&&a[i].first!=s)i++;
if(k==1){if(i==a.size())a.push_back({s,c});else a[i].second+=c;if(a[i].second>L){auto b=a[i];a.erase(a.begin()+i);a.push_back(b);}}
else if(i<a.size()){a[i].second-=c;if(a[i].second<=0)a.erase(a.begin()+i);}}
cout<<a.size()<<'\n';for(auto&p:a)cout<<p.first<<' '<<p.second<<'\n';}
