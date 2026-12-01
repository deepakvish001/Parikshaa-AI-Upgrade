#include <stdio.h>

#define MOD 1000000007LL

/* base^e mod MOD. base and result stay below MOD < 2^30, so every product is below 2^60. */
static long long power_mod(long long base, long long e) {
    long long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e % 2 == 1) result = result * base % MOD;
        base = base * base % MOD;
        e /= 2;
    }
    return result;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long r, n, ans;
        scanf("%lld %lld", &r, &n);
        long long rm = r % MOD; /* reduce r before anything else */
        if (rm == 1) {
            ans = (n + 1) % MOD; /* n + 1 terms, each 1 */
        } else {
            long long pw = power_mod(rm, n + 1);
            long long inv = power_mod(rm - 1 + MOD, MOD - 2); /* Fermat: (r - 1)^(M - 2) */
            ans = (pw - 1 + MOD) % MOD * inv % MOD;
        }
        printf("%lld\n", ans);
    }
    return 0;
}
