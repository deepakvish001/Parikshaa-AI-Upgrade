#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

/* How many combos cost at most x? p and d are sorted; j only moves left while i moves right. */
static long long count_le(const long long *p, int n, const long long *d, int m, long long x) {
    int j = m - 1;
    long long cnt = 0;
    for (int i = 0; i < n; i++) {
        while (j >= 0 && p[i] + d[j] > x) j--;
        if (j < 0) break;
        cnt += j + 1;
    }
    return cnt;
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n), *d = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &d[j]);
    qsort(p, (size_t)n, sizeof(long long), cmp_ll);
    qsort(d, (size_t)m, sizeof(long long), cmp_ll);
    long long lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (count_le(p, n, d, m, mid) >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    long long same = count_le(p, n, d, m, ans) - count_le(p, n, d, m, ans - 1);
    printf("%lld %lld\n", ans, same);
    free(p);
    free(d);
    return 0;
}
