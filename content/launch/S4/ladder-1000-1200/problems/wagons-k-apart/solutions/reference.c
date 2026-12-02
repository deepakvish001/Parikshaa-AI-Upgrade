#include <stdio.h>
#include <stdlib.h>

static long long a[200000], group[200000];

static int cmp_ll(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        /* Positions with the same remainder mod k form 1 group: sort every group in place. */
        for (int r = 0; r < k; r++) {
            int m = 0;
            for (int i = r; i < n; i += k) group[m++] = a[i];
            qsort(group, m, sizeof(long long), cmp_ll);
            for (int i = r, j = 0; i < n; i += k, j++) a[i] = group[j];
        }
        int ok = 1;
        for (int i = 0; i + 1 < n; i++) {
            if (a[i] > a[i + 1]) {
                ok = 0;
                break;
            }
        }
        puts(ok ? "YES" : "NO");
    }
    return 0;
}
