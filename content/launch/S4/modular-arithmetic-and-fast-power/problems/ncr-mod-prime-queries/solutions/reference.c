#include <stdio.h>
#include <stdlib.h>

static const long long MOD = 1000000007LL;

/* base^exp mod MOD, iterative; base and result stay below MOD, so each product is below 2^60. */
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
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int *qn = malloc(sizeof(int) * (size_t)q), *qr = malloc(sizeof(int) * (size_t)q);
    int N = 0;
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &qn[k], &qr[k]);
        if (qn[k] > N) N = qn[k];
    }
    long long *fact = malloc(sizeof(long long) * (size_t)(N + 1));
    long long *invfact = malloc(sizeof(long long) * (size_t)(N + 1));
    fact[0] = 1;
    for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
    invfact[N] = power_mod(fact[N], MOD - 2);
    for (int i = N; i >= 1; i--) invfact[i - 1] = invfact[i] * i % MOD;
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) {
        int n = qn[k], r = qr[k];
        long long ans = fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;
        len += (size_t)sprintf(out + len, "%lld\n", ans);
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
