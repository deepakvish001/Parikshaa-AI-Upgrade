#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *a, const void *b) {
    long long u = *(const long long *)a, v = *(const long long *)b;
    return (u > v) - (u < v);
}

/* Greedy check: first cow in the first stall, each next cow in the first stall at least d after the last. */
static int cows_that_fit(const long long *x, int n, int c, long long d) {
    int placed = 1;
    long long last = x[0];
    for (int i = 1; i < n; i++) {
        if (x[i] - last >= d) {
            placed++;
            last = x[i];
            if (placed == c) break;
        }
    }
    return placed;
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    long long *x = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    qsort(x, (size_t)n, sizeof(long long), cmp_ll);
    /* Last true: the largest d for which c cows fit. d = 0 always works. */
    long long lo = 0, hi = (x[n - 1] - x[0]) / (c - 1), ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (cows_that_fit(x, n, c, mid) >= c) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    printf("%lld\n", ans);
    free(x);
    return 0;
}
