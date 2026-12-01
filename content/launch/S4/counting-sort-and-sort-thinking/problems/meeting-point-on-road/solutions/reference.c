#include <stdio.h>
#include <stdlib.h>

static long long x[200000];

static int cmp_ll(const void* a, const void* b) {
    long long p = *(const long long*)a, q = *(const long long*)b;
    return (p > q) - (p < q);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    qsort(x, n, sizeof(long long), cmp_ll);
    /* The smallest best point is the lower middle house, index (n - 1) / 2. */
    long long p = x[(n - 1) / 2];
    long long total = 0; /* up to 4 * 10^14 */
    for (int i = 0; i < n; i++) total += llabs(x[i] - p);
    printf("%lld %lld\n", total, p);
    return 0;
}
