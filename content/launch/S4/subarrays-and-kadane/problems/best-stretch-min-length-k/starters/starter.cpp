#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);   // p[0..n-1]: day d is p[d - 1]
    for (int i = 0; i < n; i++) cin >> p[i];
    long long ans = 0;
    // TODO: the best total of at least k days in a row
    cout << ans << '\n';
    return 0;
}
