#include <stdio.h>
#include <stdlib.h>

#define MOD 1000000007LL

/* base^exp mod m by binary exponentiation; base < m, so every product fits in long long */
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
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        long long x, k;
        scanf("%lld %lld", &x, &k);
        long long b = x % MOD;
        long long e = power_mod(2, k, MOD - 1);
        long long ans = (b == 0) ? 0 : power_mod(b, e, MOD);
        len += (size_t)sprintf(out + len, "%lld\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
