#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the largest k with k*a + d*k*(k-1)/2 <= b. */
long long full_days(long long a, long long d, long long b) {
    long long lo = 0, hi = b / a;
    if (d > 0 && hi > 2000000000LL) hi = 2000000000LL;
    while (lo < hi) {
        long long mid = (lo + hi + 1) / 2;
        int fits = d == 0 || mid * (mid - 1) / 2 <= (b - mid * a) / d;
        if (fits) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, d, b;
        if (scanf("%lld %lld %lld", &a, &d, &b) != 3) return 0;
        printf("%lld\n", full_days(a, d, b));
    }
    return 0;
}
