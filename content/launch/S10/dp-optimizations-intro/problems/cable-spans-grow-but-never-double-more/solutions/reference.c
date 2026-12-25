#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Pole i stands at x[i] (increasing) and earns v[i]. Returns the best total of a route from pole 0. */
long long best_route(int n, const int* x, const int* v) {
    const long long NONE = -1000000000000000000LL;
    long long* dp = (long long*)malloc((size_t)n * n * sizeof(long long));
    int* q = (int*)malloc(n * sizeof(int));
    for (long long t = 0; t < (long long)n * n; t++) dp[t] = NONE;
    long long answer = v[0];
    for (int k = 1; k < n; k++) {
        dp[k] = (long long)v[0] + v[k];
        if (dp[k] > answer) answer = dp[k];
    }
    for (int i = 1; i < n; i++) {
        int head = 0, tail = 0, j = i - 1;
        for (int k = i + 1; k < n; k++) {
            int d = x[k] - x[i];
            while (j >= 0 && x[i] - x[j] <= d) {
                while (tail > head && dp[(long long)q[tail - 1] * n + i] <= dp[(long long)j * n + i]) tail--;
                q[tail++] = j--;
            }
            while (tail > head && 2LL * (x[i] - x[q[head]]) < d) head++;
            if (tail > head && dp[(long long)q[head] * n + i] > NONE) {
                long long total = dp[(long long)q[head] * n + i] + v[k];
                dp[(long long)i * n + k] = total;
                if (total > answer) answer = total;
            }
        }
    }
    free(dp);
    free(q);
    return answer;
}

int main(void) {
    int n;
    static int x[1505], v[1505];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", best_route(n, x, v));
    return 0;
}
