#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);    /* stick lengths */
    long long *xs = malloc(sizeof(long long) * (size_t)q);   /* the limit of each customer */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int k = 0; k < q; k++) scanf("%lld", &xs[k]);
    long long *ans = calloc((size_t)q, sizeof(long long));
    /* TODO: fill ans[k], the largest perimeter for customer k, or 0 */
    for (int k = 0; k < q; k++) printf("%lld\n", ans[k]);
    free(ans);
    free(xs);
    free(a);
    return 0;
}
