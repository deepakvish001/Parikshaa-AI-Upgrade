#include <stdio.h>
#include <stdlib.h>

static long long x[200000];

static int cmp_ll(const void *a, const void *b) {
    long long p = *(const long long *)a, q = *(const long long *)b;
    return (p > q) - (p < q);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    qsort(x, n, sizeof(long long), cmp_ll);
    /* The k-th smallest position is driven to slot k. Up to about 2 * 10^14 metres. */
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long d = x[i] - (i + 1);
        total += d < 0 ? -d : d;
    }
    printf("%lld\n", total);
    return 0;
}
