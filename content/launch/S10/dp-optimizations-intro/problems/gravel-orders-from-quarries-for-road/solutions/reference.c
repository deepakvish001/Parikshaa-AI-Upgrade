#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Quarry i sells nothing, or lo[i]..hi[i] tonnes for fee[i] + rate[i] * x. Returns the cost of at least W tonnes, or -1. */
long long cheapest_gravel(int n, int W, const int* lo, const int* hi, const int* fee, const int* rate) {
    const long long INF = 1000000000000000000LL;
    long long* dp = (long long*)malloc((W + 1) * sizeof(long long));
    long long* nxt = (long long*)malloc((W + 1) * sizeof(long long));
    long long* key = (long long*)malloc((W + 1) * sizeof(long long));
    int* q = (int*)malloc((W + 1) * sizeof(int));
    for (int w = 0; w <= W; w++) dp[w] = w ? INF : 0;
    for (int i = 0; i < n; i++) {
        int a = lo[i], b = hi[i];
        long long f = fee[i], r = rate[i];
        memcpy(nxt, dp, (W + 1) * sizeof(long long));
        for (int u = 0; u <= W; u++) key[u] = dp[u] - r * u;
        int head = 0, tail = 0;
        for (int w = a; w < W; w++) {
            while (tail > head && key[q[tail - 1]] >= key[w - a]) tail--;
            q[tail++] = w - a;
            if (q[head] < w - b) head++;
            long long price = key[q[head]] + f + r * w;
            if (price < nxt[w]) nxt[w] = price;
        }
        for (int u = W - b > 0 ? W - b : 0; u <= W; u++) {
            long long x = W - u > a ? W - u : a;
            long long price = dp[u] + f + r * x;
            if (price < nxt[W]) nxt[W] = price;
        }
        long long* t = dp;
        dp = nxt;
        nxt = t;
    }
    long long answer = dp[W] < INF ? dp[W] : -1;
    free(dp);
    free(nxt);
    free(key);
    free(q);
    return answer;
}

int main(void) {
    int n, W;
    static int lo[105], hi[105], fee[105], rate[105];
    if (scanf("%d %d", &n, &W) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &lo[i], &hi[i], &fee[i], &rate[i]);
    printf("%lld\n", cheapest_gravel(n, W, lo, hi, fee, rate));
    return 0;
}
