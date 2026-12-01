#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

/* The first index i with c[i] >= x (m if none): the module's binary search, "first true". */
static int first_at_least(const long long *c, int m, long long x) {
    int lo = 0, hi = m - 1, res = m;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (c[mid] >= x) {
            res = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return res;
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    long long *c = malloc(sizeof(long long) * (size_t)m);
    long long *pre = malloc(sizeof(long long) * (size_t)(m + 1));
    for (int i = 0; i < m; i++) scanf("%lld", &c[i]);
    qsort(c, (size_t)m, sizeof(long long), cmp);
    pre[0] = 0;   /* pre[k]: total charge of the k weakest batteries */
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + c[i];
    for (int j = 0; j < q; j++) {
        long long g;
        scanf("%lld", &g);
        long long lo = 1, hi = pre[m] / g, ans = 0;   /* T = 0 always works */
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            int k = first_at_least(c, m, mid);   /* c[0..k-1] < mid */
            long long full = m - k;   /* the others give mid hours each, never more */
            int ok = full >= g || pre[k] + mid * full >= g * mid;
            if (ok) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        printf("%lld\n", ans);
    }
    free(c);
    free(pre);
    return 0;
}
