#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

/* First index i with up[i] >= x, or h if there is none: how many marks of the upper half are below x. */
static int first_at_least(const long long *up, int h, long long x) {
    int lo = 0, hi = h - 1, ans = h;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (up[mid] >= x) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp_ll);
    int h = (n + 1) / 2;
    const long long *up = a + n / 2;   /* the upper half, sorted */
    long long *pre = malloc(sizeof(long long) * (size_t)(h + 1));
    pre[0] = 0;
    for (int i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];
    for (int t = 0; t < q; t++) {
        long long k;
        scanf("%lld", &k);
        long long lo = up[0], hi = up[h - 1] + k / h;
        long long ans = lo;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            int c = first_at_least(up, h, mid);
            long long cost = (long long)c * mid - pre[c];
            if (cost <= k) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        printf("%lld\n", ans);
    }
    free(a);
    free(pre);
    return 0;
}
