#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* v: the n pays in the order the orders arrive. Returns the largest total. */
long long best_earning(int n, const int* v) {
    long long dp[31], nw[31];
    for (int t = 0; t <= 30; t++) dp[t] = -1;
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int t = 0; t <= 30; t++) nw[t] = -1;
        for (int t = 0; t <= 30; t++) {
            if (dp[t] < 0) continue;
            int down = t ? t - 1 : 0;
            if (dp[t] > nw[down]) nw[down] = dp[t];
            if (t < 30 && dp[t] + (v[i] >> t) > nw[t + 1]) nw[t + 1] = dp[t] + (v[i] >> t);
        }
        for (int t = 0; t <= 30; t++) dp[t] = nw[t];
    }
    long long best = 0;
    for (int t = 0; t <= 30; t++)
        if (dp[t] > best) best = dp[t];
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int v[80005];
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", best_earning(n, v));
    return 0;
}
