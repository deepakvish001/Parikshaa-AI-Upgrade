#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

int countRows(int n, int w, int t, int k) {
    int full = (1 << (w - 1)) - 1;
    vector<long long> cnt(full + 1, 0);
    cnt[0] = 1;
    for (int tree = 1; tree <= n; tree++) {
        int need = tree >= w ? t : 0;
        vector<long long> after(full + 1, 0);
        for (int mask = 0; mask <= full; mask++) {
            long long ways = cnt[mask];
            if (ways == 0) continue;
            int seen = __builtin_popcount(mask);
            if (seen + 1 >= need) {
                long long& to = after[(mask << 1 | 1) & full];
                to = (to + (int)((unsigned)ways * (unsigned)(k - seen))) % MOD;
            }
            if (seen < need) continue;
            for (int p = 0; p < w - 1; p++) {
                if ((mask >> p & 1) == 0) continue;
                int moved = (mask ^ (1 << p)) << 1 | 1;
                long long& to = after[moved & full];
                to = (to + ways) % MOD;
            }
        }
        cnt = after;  // viz: tree
    }
    long long answer = 0;
    for (long long ways : cnt) answer += ways;
    return (int)(answer % MOD);
}

int main() {
    int n, w, t, k;
    cin >> n >> w >> t >> k;
    cout << countRows(n, w, t, k) << '\n';
    return 0;
}
