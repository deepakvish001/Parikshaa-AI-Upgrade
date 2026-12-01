#include <stdio.h>
#include <stdlib.h>

/* Greedy check: count garlands of k neighbouring open flowers, a new run after each garland. */
static long long garlands_by(const long long *b, long long n, long long k, long long m, long long day) {
    long long made = 0, run = 0;
    for (long long i = 0; i < n; i++) {
        if (b[i] <= day) {
            run++;
            if (run == k) {
                made++;
                run = 0;
                if (made == m) break;
            }
        } else {
            run = 0;
        }
    }
    return made;
}

int main(void) {
    long long n, m, k;
    if (scanf("%lld %lld %lld", &n, &m, &k) != 3) return 0;
    long long *b = malloc(sizeof(long long) * (size_t)n);
    long long lo = 0, hi = 0;
    for (long long i = 0; i < n; i++) {
        scanf("%lld", &b[i]);
        if (i == 0 || b[i] < lo) lo = b[i];
        if (i == 0 || b[i] > hi) hi = b[i];
    }
    if (m * k > n) {
        printf("-1\n");
        free(b);
        return 0;
    }
    /* First true: the smallest day on which m garlands can be made. */
    long long ans = -1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (garlands_by(b, n, k, m, mid) >= m) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    free(b);
    return 0;
}
