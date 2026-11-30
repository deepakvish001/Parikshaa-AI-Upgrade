#include <stdio.h>

/* Puts work(m) in *lo and work(m + 1) in *hi. On every level of the tree the piles have only
   two neighbouring sizes, so the two values travel together. Depth is about log2(m) <= 57.
   The biggest answer (n = 10^17) is about 5.66 * 10^18: it fits in long long. */
void work_pair(long long m, long long *lo, long long *hi) {
    if (m == 1) {
        *lo = 0;
        *hi = 2;
        return;
    }
    long long h = m / 2;
    /* Leap of faith: work_pair(h) already gives work(h) and work(h + 1). */
    long long a, b;
    work_pair(h, &a, &b);
    if (m % 2 == 0) {
        /* m = 2h splits into h + h; m + 1 = 2h + 1 splits into h + (h + 1). */
        *lo = m + 2 * a;
        *hi = m + 1 + a + b;
    } else {
        /* m = 2h + 1 splits into h + (h + 1); m + 1 = 2h + 2 splits into (h + 1) + (h + 1). */
        *lo = m + a + b;
        *hi = m + 1 + 2 * b;
    }
}

long long merge_work(long long n) {
    long long lo, hi;
    work_pair(n, &lo, &hi);
    return lo;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", merge_work(n));
    }
    return 0;
}
