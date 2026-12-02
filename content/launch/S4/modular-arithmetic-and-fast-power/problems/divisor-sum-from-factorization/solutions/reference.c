#include <stdio.h>

#define MOD 1000000007LL

/* base^exp mod MOD; base < MOD after the first line, so every product fits in long long */
static long long power_mod(long long base, long long exp) {
    long long result = 1;
    base %= MOD;
    while (exp > 0) {
        if (exp & 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return result;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    long long cnt = 1, total = 1;
    for (int i = 0; i < m; i++) {
        long long p, e;
        scanf("%lld %lld", &p, &e);
        cnt = cnt * ((e + 1) % MOD) % MOD;
        long long b = p % MOD, term;
        if (b == 1) {
            term = (e + 1) % MOD;
        } else {
            long long top = (power_mod(b, e + 1) - 1 + MOD) % MOD;
            term = top * power_mod((b - 1 + MOD) % MOD, MOD - 2) % MOD;
        }
        total = total * term % MOD;
    }
    printf("%lld\n%lld\n", cnt, total);
    return 0;
}
