#include <stdio.h>

#define MOD 1000000007LL /* an integer literal, not 1e9 + 7 */

/* base^e mod MOD. base and result stay below MOD < 2^30, so each product is below 2^60. */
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
        long long n;
        scanf("%lld", &n);
        long long total = power_mod(26, n);
        long long novowel = power_mod(21, n);
        printf("%lld\n", (total - novowel + MOD) % MOD); /* + MOD: never negative */
    }
    return 0;
}
