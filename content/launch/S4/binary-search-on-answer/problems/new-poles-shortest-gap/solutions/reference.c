#include <stdio.h>
#include <stdlib.h>

static int m;
static long long k;
static long long *gaps;

/* New poles so that no gap is longer than x; stops early once the count passes k. */
static long long need(long long x) {
    long long c = 0;
    for (int i = 0; i < m; i++) {
        c += (gaps[i] - 1) / x;
        if (c > k) return c;
    }
    return c;
}

int main(void) {
    int n;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    m = n - 1;
    gaps = malloc(sizeof(long long) * (size_t)m);
    long long mx = 0;
    for (int i = 0; i < m; i++) {
        gaps[i] = p[i + 1] - p[i];
        if (gaps[i] > mx) mx = gaps[i];
    }
    long long lo = 1, hi = mx, ans = mx;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (need(mid) <= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    free(p);
    free(gaps);
    return 0;
}
