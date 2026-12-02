#include <stdio.h>
#include <stdlib.h>

static long long a[100000], b[100000];

static int cmp_ll(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &b[j]);
    qsort(b, m, sizeof(long long), cmp_ll);
    long long r = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        /* Closed search: the first router at or after x. If there is none, j stays m. */
        int lo = 0, hi = m - 1, j = m;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (b[mid] >= x) {
                j = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        long long d = -1;
        if (j < m) d = b[j] - x;
        if (j > 0 && (d < 0 || x - b[j - 1] < d)) d = x - b[j - 1];
        if (d > r) r = d;
    }
    printf("%lld\n", r);
    return 0;
}
