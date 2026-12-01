#include <stdio.h>
#include <stdlib.h>

static long long p[200000];

static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    qsort(p, n, sizeof(long long), cmp_ll);
    /* A gap can be 2 * 10^9, just inside an int; long long keeps it safe. With 1 post the answer is 0. */
    long long best = 0;
    for (int i = 1; i < n; i++) {
        long long gap = p[i] - p[i - 1];
        if (gap > best) best = gap;
    }
    printf("%lld\n", best);
    return 0;
}
