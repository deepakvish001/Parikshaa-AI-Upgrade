#include <stdio.h>

static long long gcd_ll(long long x, long long y) {
    while (y) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n, a, b;
        scanf("%lld %lld %lld", &n, &a, &b);
        long long lc = a / gcd_ll(a, b) * b;
        long long lo = 1, hi = n * (a < b ? a : b), ans = hi;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            long long c = mid / a + mid / b - mid / lc;
            if (c >= n) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        printf("%lld\n", ans);
    }
    return 0;
}
