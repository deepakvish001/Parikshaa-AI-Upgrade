#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_workers(int n, int C, int s, const int* t, const int* tool, int m, const int* xs, const int* ys) {
    static int dp[(1 << 16) * 4];
    int need[16] = {0};
    for (int i = 0; i < m; i++) need[ys[i] - 1] |= 1 << (xs[i] - 1);
    int full = (1 << n) - 1;
    const int big = 1000000000;
    for (int i = 0; i < (full + 1) * 4; i++) dp[i] = big;
    for (int j = 0; j < n; j++)
        if (need[j] == 0) dp[(1 << j) * 4 + tool[j] - 1] = 10000 + t[j];
    for (int mask = 1; mask < full; mask++) {
        int base = mask * 4;
        for (int j = 0; j < n; j++) {
            if ((mask >> j & 1) || (need[j] & mask) != need[j]) continue;
            int kind = tool[j] - 1, best = big;
            for (int k = 0; k < 4; k++) {
                int v = dp[base + k];
                if (v >= big) continue;
                int total = v % 10000 + t[j] + (k != kind ? s : 0);
                int value = total <= C ? v / 10000 * 10000 + total : (v / 10000 + 1) * 10000 + t[j];
                if (value < best) best = value;
            }
            int at = (mask | 1 << j) * 4 + kind;
            if (best < dp[at]) dp[at] = best;
        }
    }
    int result = big;
    for (int k = 0; k < 4; k++)
        if (dp[full * 4 + k] < result) result = dp[full * 4 + k];
    return result / 10000;
}

int main(void) {
    int n, m, C, s, t[16], tool[16], xs[125], ys[125];
    if (scanf("%d %d %d %d", &n, &m, &C, &s) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    for (int i = 0; i < n; i++) scanf("%d", &tool[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &xs[i], &ys[i]);
    printf("%d\n", fewest_workers(n, C, s, t, tool, m, xs, ys));
    return 0;
}
