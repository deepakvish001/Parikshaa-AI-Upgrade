#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest total cost to get one sack, or -1. */
long long least_cost(int k, const int* sacks, int n) {
    static long long dp[200][200];
    long long upto[201];
    if ((n - 1) % (k - 1) != 0) return -1;
    upto[0] = 0;
    for (int i = 0; i < n; i++) {
        upto[i + 1] = upto[i] + sacks[i];
        dp[i][i] = 0;
    }
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i + len <= n; i++) {
            int j = i + len - 1;
            long long best = -1;
            for (int m = i; m < j; m += k - 1) {
                long long cost = dp[i][m] + dp[m + 1][j];
                if (best < 0 || cost < best) best = cost;
            }
            if ((len - 1) % (k - 1) == 0) best += upto[j + 1] - upto[i];
            dp[i][j] = best;
        }
    }
    return dp[0][n - 1];
}

int main(void) {
    int n, k;
    int sacks[200];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &sacks[i]);
    printf("%lld\n", least_cost(k, sacks, n));
    return 0;
}
