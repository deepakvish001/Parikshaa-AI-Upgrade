#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every target it walks all 2^n groups of switches again (XOR built
// with the lowest bit) and keeps the smallest group that matches. That is q * 2^n steps, up to
// 10^5 * 10^6 = 10^11.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> s(n);
    for (int j = 0; j < n; j++) cin >> s[j];
    int N = 1 << n;
    vector<int> xr(N, 0), pc(N, 0);
    string out;
    while (q--) {
        int t;
        cin >> t;
        int ans = (t == 0) ? 0 : -1;
        for (int mask = 1; mask < N; mask++) {
            int low = mask & -mask;
            int prev = mask ^ low;
            xr[mask] = xr[prev] ^ s[__builtin_ctz(low)];
            pc[mask] = pc[prev] + 1;
            if (xr[mask] == t && (ans < 0 || pc[mask] < ans)) ans = pc[mask];
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
