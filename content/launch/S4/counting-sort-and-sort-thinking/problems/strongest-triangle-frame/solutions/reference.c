#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *p, const void *r) {
    long long x = *(const long long *)p, y = *(const long long *)r;
    return (x > y) - (x < y);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp_ll);   /* shortest first */
    /* (limit, customer index) packed as limit * q + index */
    long long *qs = malloc(sizeof(long long) * (size_t)q);
    for (int k = 0; k < q; k++) {
        long long x;
        scanf("%lld", &x);
        qs[k] = x * q + k;
    }
    qsort(qs, (size_t)q, sizeof(long long), cmp_ll);
    long long *ans = calloc((size_t)q, sizeof(long long));
    long long best = 0;
    int j = 0;
    for (int t = 0; t < q; t++) {
        long long x = qs[t] / q;
        int k = (int)(qs[t] % q);
        while (j < n && a[j] <= x) {
            if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
            j++;
        }
        ans[k] = best;
    }
    char *out = malloc((size_t)q * 21 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) len += (size_t)sprintf(out + len, "%lld\n", ans[k]);
    fwrite(out, 1, len, stdout);
    free(out);
    free(ans);
    free(qs);
    free(a);
    return 0;
}
