#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

int count_rows(int n, int w, int t, int k) {
    static long long cnt[2048], after[2048];
    int full = (1 << (w - 1)) - 1;
    cnt[0] = 1;
    for (int tree = 1; tree <= n; tree++) {
        int need = tree >= w ? t : 0;
        for (int mask = 0; mask <= full; mask++) after[mask] = 0;
        for (int mask = 0; mask <= full; mask++) {
            long long ways = cnt[mask];
            if (ways == 0) continue;
            int seen = 0;
            for (int p = 0; p < w - 1; p++) seen += mask >> p & 1;
            if (seen + 1 >= need) {
                int to = (mask << 1 | 1) & full;
                after[to] = (after[to] + ways * (k - seen)) % MOD;
            }
            if (seen < need) continue;
            for (int p = 0; p < w - 1; p++) {
                if ((mask >> p & 1) == 0) continue;
                int to = ((mask ^ (1 << p)) << 1 | 1) & full;
                after[to] = (after[to] + ways) % MOD;
            }
        }
        for (int mask = 0; mask <= full; mask++) cnt[mask] = after[mask];
    }
    long long answer = 0;
    for (int mask = 0; mask <= full; mask++) answer += cnt[mask];
    return (int)(answer % MOD);
}

int main(void) {
    int n, w, t, k;
    if (scanf("%d %d %d %d", &n, &w, &t, &k) != 4) return 0;
    printf("%d\n", count_rows(n, w, t, k));
    return 0;
}
