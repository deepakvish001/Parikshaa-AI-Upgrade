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
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long v;
        scanf("%lld", &v);
        pre[i] = (pre[i - 1] + v) % MOD;
    }
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        long long length = r - l + 1;
        long long diff = ((pre[r] - pre[l - 1]) % MOD + MOD) % MOD;
        long long ans = diff * power_mod(length, MOD - 2) % MOD;
        len += (size_t)sprintf(out + len, "%lld\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(pre);
    return 0;
}
