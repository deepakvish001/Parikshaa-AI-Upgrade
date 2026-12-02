#include <stdio.h>

static const long long MOD = 1000000007LL;

/* base^exp mod m, iterative. base and result stay below m <= MOD, so each product is below 2^60. */
static long long power_mod(long long base, long long exp, long long m) {
    long long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if (exp & 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, b, c;
        scanf("%lld %lld %lld", &a, &b, &c);
        long long base = a % MOD;
        long long ans;
        if (base == 0) {
            ans = (b == 0 && c > 0) ? 1 : 0;
        } else {
            long long e = power_mod(b, c, MOD - 1);
            ans = power_mod(base, e, MOD);
        }
        printf("%lld\n", ans);
    }
    return 0;
}
