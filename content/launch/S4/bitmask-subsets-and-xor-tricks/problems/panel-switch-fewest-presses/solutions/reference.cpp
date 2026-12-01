#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> s(n);
    for (int j = 0; j < n; j++) cin >> s[j];
    int N = 1 << n;
    vector<int> xr(N, 0), pc(N, 0);   // lights flipped by mask, switches in mask
    vector<int> best(1 << m, -1);   // fewest switches for each pattern, -1 if none
    best[0] = 0;   // pressing nothing gives the all-off pattern
    for (int mask = 1; mask < N; mask++) {
        int low = mask & -mask;
        int prev = mask ^ low;
        xr[mask] = xr[prev] ^ s[__builtin_ctz(low)];   // viz: subset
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
