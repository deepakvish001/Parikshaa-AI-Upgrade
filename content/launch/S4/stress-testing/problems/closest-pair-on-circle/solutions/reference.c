#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    long long L;
    if (scanf("%d %lld", &n, &L) != 2) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    qsort(p, (size_t)n, sizeof(long long), cmp_ll);
    /* the n - 1 gaps between sorted neighbours, then the wrap-around arc past the gate */
    long long ans = L;
    for (int i = 1; i < n; i++) {
        long long gap = p[i] - p[i - 1];
        if (gap < ans) ans = gap;
    }
    long long wrap = L - p[n - 1] + p[0];
    if (wrap < ans) ans = wrap;
    printf("%lld\n", ans);
    free(p);
    return 0;
}
