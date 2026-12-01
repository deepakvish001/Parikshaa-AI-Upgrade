#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);   // v[0..n-1]: shop 1 is v[0], and shop n is next to shop 1
    for (int i = 0; i < n; i++) cin >> v[i];
    long long ans = 0;
    // TODO: the best total of a block of consecutive shops around the ring
    cout << ans << '\n';
    return 0;
}
