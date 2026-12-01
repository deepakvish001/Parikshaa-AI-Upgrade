#include <stdio.h>
#include <stdlib.h>

static int n;
static long long k;
static long long *s, *d;

/* How many cells have price <= x? Stops as soon as the count reaches k. */
static long long count_at_most(long long x) {
    long long j = n, total = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;
        if (j == 0) break;
        total += j;
        if (total >= k) return total;
    }
    return total;
}

int main(void) {
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    s = malloc(sizeof(long long) * (size_t)n);
    d = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &s[i], &d[i]);
    long long lo = s[0];
    long long hi = s[n - 1] + (long long)(n - 1) * d[n - 1];
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (count_at_most(mid) >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    free(s);
    free(d);
    return 0;
}
