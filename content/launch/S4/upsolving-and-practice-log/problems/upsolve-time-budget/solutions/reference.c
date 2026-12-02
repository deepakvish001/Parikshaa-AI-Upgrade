#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)n);
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    qsort(t, (size_t)n, sizeof(long long), cmp_ll);   /* shortest problems first */
    pre[0] = 0;
    for (int k = 1; k <= n; k++) pre[k] = pre[k - 1] + t[k - 1];
    while (q--) {
        long long b;
        scanf("%lld", &b);
        int lo = 0, hi = n, ans = -1;   /* last k with pre[k] <= b */
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (pre[mid] <= b) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        printf("%d %lld\n", ans, pre[ans]);
    }
    free(t);
    free(pre);
    return 0;
}
