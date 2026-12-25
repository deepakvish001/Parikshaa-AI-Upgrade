#include <limits.h>

long long best_profit(const int* v, int n, int w, int lo, int hi) {
    int half = 1 << (w - 1);
    static long long dp[1024], nw[1024];
    for (int m = 0; m < half; m++) dp[m] = LLONG_MIN;
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int m = 0; m < half; m++) nw[m] = LLONG_MIN;
        for (int mask = 0; mask < half; mask++) {
            if (dp[mask] == LLONG_MIN) continue;
            for (int bit = 0; bit < 2; bit++) {
                int block = mask * 2 + bit;
                int c = __builtin_popcount(block);
                if (i >= w - 1 && (c < lo || c > hi)) continue;
                int key = block & (half - 1);
                long long total = dp[mask] + (bit ? (long long)v[i] : 0LL);
                if (total > nw[key]) nw[key] = total;
            }
        }
        for (int m = 0; m < half; m++) dp[m] = nw[m];
    }
    long long best = LLONG_MIN;
    for (int m = 0; m < half; m++)
        if (dp[m] > best) best = dp[m];
    return best;
}

int main(void) {
    int n, w, lo, hi;
    if (scanf("%d %d %d %d", &n, &w, &lo, &hi) != 4) return 0;
    static int v[1005];
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", best_profit(v, n, w, lo, hi));
    return 0;
}
