#include <stdio.h>
#include <string.h>

#define MOD 1000000007LL

static char b[100005];

/* base^e mod MOD by repeated squaring; base and result stay below MOD. */
static long long power_mod(long long base, long long e) {
    long long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e & 1) result = result * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return result;
}

/* The other way: reduce the exponent mod MOD - 1 (Fermat), digit by digit. That is only allowed
   when a is not a multiple of MOD; here a <= 10^9 < MOD, so that means a = 0, handled first. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        long long a;
        scanf("%lld %100004s", &a, b);
        a %= MOD;
        int is_zero_exponent = (strcmp(b, "0") == 0);
        if (a == 0) {
            printf("%lld\n", is_zero_exponent ? 1LL : 0LL); /* 0^0 = 1, 0^b = 0 for b >= 1 */
            continue;
        }
        long long e = 0;
        for (int j = 0; b[j]; j++) e = (e * 10 + (b[j] - '0')) % (MOD - 1);
        printf("%lld\n", power_mod(a, e));
    }
    return 0;
}
