#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    const long long LIMIT = 1000000000LL; /* 10^9 * 10^9 = 10^18, the largest x */
    for (int k = 0; k < q; k++) {
        long long x;
        scanf("%lld", &x);
        /* The first r with r * r > x; the answer is r - 1. hi keeps mid * mid at most 10^18. */
        long long lo = 0, hi = (x < LIMIT ? x : LIMIT) + 1;
        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;
            if (mid * mid > x) hi = mid;
            else lo = mid + 1;
        }
        printf("%lld\n", lo - 1);
    }
    return 0;
}
