#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i], w[i] for i = 2..n and a[i] for i = 1..n. Return the largest profit. */
long long best_profit(int n, int m, const int* up, const long long* w, const long long* a) {
    int k = 2 * m;
    long long** dp = (long long**)malloc((n + 1) * sizeof(long long*));
    int* top = (int*)malloc((n + 1) * sizeof(int)); /* largest count kept in dp[v] */
    for (int v = 1; v <= n; v++) {
        dp[v] = (long long*)malloc(2 * sizeof(long long));
        dp[v][0] = 0;
        dp[v][1] = a[v];
        top[v] = 1;
    }
    for (int v = n; v > 1; v--) {
        int p = up[v];
        int all = top[v] + top[p] < k ? top[v] + top[p] : k;
        long long* out = (long long*)malloc((all + 1) * sizeof(long long));
        for (int j = 0; j <= all; j++) out[j] = -4000000000000000000LL;
        for (int j = 0; j <= top[v]; j++) dp[v][j] -= w[v] * (j < k - j ? j : k - j);
        for (int i = 0; i <= top[p]; i++)
            for (int j = 0; j <= top[v] && i + j <= k; j++) {
                long long x = dp[p][i] + dp[v][j];
                if (x > out[i + j]) out[i + j] = x;
            }
        free(dp[v]);
        free(dp[p]);
        dp[p] = out;
        top[p] = all;
    }
    long long answer = dp[1][k];
    free(dp[1]);
    free(dp);
    free(top);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* a = (long long*)calloc(n + 1, sizeof(long long));
    long long* w = (long long*)calloc(n + 1, sizeof(long long));
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    for (int i = 2; i <= n; i++) scanf("%d %lld", &up[i], &w[i]);
    printf("%lld\n", best_profit(n, m, up, w, a));
    free(a);
    free(w);
    free(up);
    return 0;
}
