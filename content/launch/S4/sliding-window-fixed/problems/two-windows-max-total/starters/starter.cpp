#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> v(n);   // v[0..n-1]: day 1 is v[0]
    for (auto &x : v) cin >> x;
    long long ans = 0;   // TODO: the best total of 2 blocks of k days that do not share a day
    cout << ans << '\n';
    return 0;
}
