#include <stdio.h>

/* need / days rounded UP, with whole numbers only. */
static long long times_needed(long long need, long long days) {
    return (need + days - 1) / days;
}

int main(void) {
    int k, t;
    if (scanf("%d %d", &k, &t) != 2) return 0;
    long long prices[50], days[50];
    for (int p = 0; p < k; p++) scanf("%lld %lld", &prices[p], &days[p]);
    while (t--) {
        long long budget, need;
        scanf("%lld %lld", &budget, &need);
        long long best = -1;
        for (int p = 0; p < k; p++) {
            long long cost = times_needed(need, days[p]) * prices[p];
            if (cost <= budget && (best == -1 || cost < best)) best = cost;
        }
        if (best == -1) printf("NONE\n");
        else printf("%lld\n", best);
    }
    return 0;
}
