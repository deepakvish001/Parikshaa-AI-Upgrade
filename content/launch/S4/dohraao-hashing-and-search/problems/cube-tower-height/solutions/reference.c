#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int qi = 0; qi < q; qi++) {
        long long n;
        scanf("%lld", &n);
        /* The answer k is at most n and below 2 * 10^6. */
        long long lo = 1, hi = n < 2000000LL ? n : 2000000LL;
        long long ans = 0;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            /* 1^3 + ... + mid^3 = t * t; test t * t <= n as t <= n / t to stay below 10^18. */
            long long t = mid * (mid + 1) / 2;
            if (t <= n / t) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        printf("%lld\n", ans);
    }
    return 0;
}
