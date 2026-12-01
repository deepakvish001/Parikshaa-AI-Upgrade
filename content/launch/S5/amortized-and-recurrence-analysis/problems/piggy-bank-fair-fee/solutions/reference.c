#include <stdio.h>

long long gcd_of(long long x, long long y) {
    while (y != 0) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

/* Smallest fee as a reduced fraction *num / *den: S(i) / i at the last growth push, or 1. */
void fair_fee(long long n, long long c, long long f, long long *num, long long *den) {
    long long p = 1, q = 1, cap = c, copies = 0;
    while (cap <= n - 1) {
        copies += cap;
        long long i = cap + 1;
        p = i + copies;
        q = i;
        if (cap > (n - 1) / f) break;
        cap *= f;
    }
    long long g = gcd_of(p, q);
    *num = p / g;
    *den = q / g;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, c, f, p, q;
        if (scanf("%lld %lld %lld", &n, &c, &f) != 3) return 0;
        fair_fee(n, c, f, &p, &q);
        printf("%lld/%lld\n", p, q);
    }
    return 0;
}
