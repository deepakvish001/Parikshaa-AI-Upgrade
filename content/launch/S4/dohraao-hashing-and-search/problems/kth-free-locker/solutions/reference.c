#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *d = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    qsort(d, (size_t)n, sizeof(long long), cmp_ll);
    long long m = 0;   /* keep each taken locker once */
    for (int i = 0; i < n; i++)
        if (m == 0 || d[i] != d[m - 1]) d[m++] = d[i];
    char *out = malloc((size_t)q * 21 + 1);
    size_t len = 0;
    while (q--) {
        long long k;
        scanf("%lld", &k);
        long long lo = 0, hi = m - 1, pos = m;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            if (d[mid] - 1 - mid >= k) {
                pos = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        len += (size_t)sprintf(out + len, "%lld\n", k + pos);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(d);
    return 0;
}
