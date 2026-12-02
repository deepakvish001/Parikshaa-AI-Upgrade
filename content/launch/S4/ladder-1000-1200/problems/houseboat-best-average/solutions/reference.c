#include <stdio.h>
#include <limits.h>

static long long P[200001];
static int n, k;

/* Is there a stretch of at least k days with average >= m? */
static int reachable(long long m) {
    long long low = LLONG_MAX;
    for (int i = k; i <= n; i++) {
        long long j = i - k;
        long long qj = P[j] - m * j;
        if (qj < low) low = qj;
        if (P[i] - m * i >= low) return 1;
    }
    return 0;
}

int main(void) {
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long lo = LLONG_MAX, hi = LLONG_MIN;
    P[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        P[i] = P[i - 1] + x;
        if (x < lo) lo = x;
        if (x > hi) hi = x;
    }
    long long ans = lo;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (reachable(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    printf("%lld\n", ans);
    return 0;
}
