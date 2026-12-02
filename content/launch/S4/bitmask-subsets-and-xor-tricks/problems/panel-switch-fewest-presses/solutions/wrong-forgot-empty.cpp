#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop starts at mask 1 and best[0] is never set, so the empty group is forgotten.
// A target with every light off prints -1 (or the size of some group whose XOR is 0) instead of 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> s(n);
    for (int j = 0; j < n; j++) cin >> s[j];
    int N = 1 << n;
    vector<int> xr(N, 0), pc(N, 0), best(1 << m, -1);
    for (int mask = 1; mask < N; mask++) {
        int low = mask & -mask;
        int prev = mask ^ low;
        xr[mask] = xr[prev] ^ s[__builtin_ctz(low)];
        pc[mask] = pc[prev] + 1;
        int x = xr[mask];
        if (best[x] < 0 || pc[mask] < best[x]) best[x] = pc[mask];
    }
    string out;
    while (q--) {
        int t;
        cin >> t;
        out += to_string(best[t]);
        out += '\n';
    }
    cout << out;
    return 0;
}
