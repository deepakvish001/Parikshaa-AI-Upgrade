#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the pay of slot i, k is the largest meter value allowed. Returns the most money. */
long long best_earning(int n, const long long* p, int k) {
    if (k > n) k = n;
    long long low = -(1LL << 60);
    long long best[2001], now[2001];
    for (int t = 0; t <= k; t++) best[t] = low;
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int t = 0; t <= k; t++) now[t] = low;
        for (int t = 0; t <= k; t++) {
            int down = t > 2 ? t - 2 : 0;
            if (best[t] > now[down]) now[down] = best[t];
            if (t < k && best[t] + p[i] > now[t + 1]) now[t + 1] = best[t] + p[i];
        }
        for (int t = 0; t <= k; t++) best[t] = now[t];
    }
    long long answer = 0;
    for (int t = 0; t <= k; t++)
        if (best[t] > answer) answer = best[t];
    return answer;
}

int main(void) {
    int n, k;
    static long long p[2000];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    printf("%lld\n", best_earning(n, p, k));
    return 0;
}
