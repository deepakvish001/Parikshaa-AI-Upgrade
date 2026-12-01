#include <stdio.h>

static long long a[50000];

/* Bags needed with bag size p: a shop that needs x kilos gets ceil(x / p) bags.
   x can be 10^12 and the count 5 * 10^16, so everything is long long; we stop once the count passes t. */
static long long bags_at(int n, long long p, long long t) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += (a[i] + p - 1) / p;
        if (total > t) return total;
    }
    return total;
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    long long top = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        if (a[i] > top) top = a[i];
    }
    /* Every shop needs at least 1 bag, whatever the size. With fewer than n bags nothing works. */
    if (t < n) {
        printf("-1\n");
        return 0;
    }
    /* Decision: are t bags enough with size p? If p works, p + 1 works too.
       lo = 1 is the smallest bag; hi = max(a) works (1 bag per shop, and n <= t). */
    long long lo = 1, hi = top, ans = top;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (bags_at(n, mid, t) <= t) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld %lld\n", ans, bags_at(n, ans, t));
    return 0;
}
