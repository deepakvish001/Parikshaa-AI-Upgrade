#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *a, const void *b) {
    long long u = *(const long long *)a, v = *(const long long *)b;
    return (u > v) - (u < v);
}

/* Pairs with gap <= x on sorted heights, by 2 pointers; stops once k pairs are found. */
static long long pairs_within(const long long *h, int n, long long x, long long k) {
    long long total = 0;
    int i = 0;
    for (int j = 0; j < n; j++) {
        while (h[j] - h[i] > x) i++;
        total += j - i;
        if (total >= k) break;
    }
    return total;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    qsort(h, (size_t)n, sizeof(long long), cmp_ll);
    /* First true: the smallest gap x with at least k pairs whose gap is <= x. */
    long long lo = 0, hi = h[n - 1] - h[0], ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (pairs_within(h, n, mid, k) >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    free(h);
    return 0;
}
