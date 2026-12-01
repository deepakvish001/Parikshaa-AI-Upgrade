#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int m = 2 * n;
    long long *d = malloc(sizeof(long long) * (size_t)m);
    long long total = 0;
    /* everyone starts at centre B; moving student i to A changes the total by d[i] = a - b */
    for (int i = 0; i < m; i++) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        total += b;
        d[i] = a - b;
    }
    qsort(d, (size_t)m, sizeof(long long), cmp_ll);
    for (int k = 0; k < n; k++) total += d[k];
    printf("%lld\n", total);
    free(d);
    return 0;
}
