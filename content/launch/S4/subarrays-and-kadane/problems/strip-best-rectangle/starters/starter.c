#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n * (size_t)m);   /* a[i * m + j], 0-based */
    for (long long k = 0; k < (long long)n * m; k++) scanf("%lld", &a[k]);
    long long best = 0;
    /* TODO: find the largest total of a block of plots (at least 1 plot) */
    printf("%lld\n", best);
    free(a);
    return 0;
}
