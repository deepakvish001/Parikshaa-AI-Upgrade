#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BASE (1LL << 17)

/* dp value = score * BASE + teams, so a tie prefers more teams */
static long long plan(int n, int width, const long long* pre, long long* dp, long long fee) {
    for (int i = 0; i < width; i++) dp[i] = 0;
    for (int i = width; i <= n; i++) {
        long long take = dp[i - width] + (pre[i] - pre[i - width] - fee) * BASE + 1;
        dp[i] = take > dp[i - 1] ? take : dp[i - 1];
    }
    return dp[n];
}

/* Returns the smallest number of teams that brings at least need kg, or -1. */
int fewest_teams(int n, int width, long long need, const int* kilos) {
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    long long* dp = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + kilos[i];
    long long answer = -1;
    if (plan(n, width, pre, dp, 0) / BASE >= need) {
        long long lo = 1, hi = 1;
        for (int i = width; i <= n; i++)
            if (pre[i] - pre[i - width] + 1 > hi) hi = pre[i] - pre[i - width] + 1;
        while (hi - lo > 1) {
            long long fee = (lo + hi) / 2;
            long long got = plan(n, width, pre, dp, fee);
            if (got / BASE + fee * (got % BASE) >= need) lo = fee;
            else hi = fee;
        }
        long long score = plan(n, width, pre, dp, lo) / BASE;
        answer = (need - score + lo - 1) / lo;
    }
    free(pre);
    free(dp);
    return (int)answer;
}

int main(void) {
    int n, width;
    long long need;
    if (scanf("%d %d %lld", &n, &width, &need) != 3) return 0;
    int* kilos = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &kilos[i]);
    printf("%d\n", fewest_teams(n, width, need, kilos));
    free(kilos);
    return 0;
}
