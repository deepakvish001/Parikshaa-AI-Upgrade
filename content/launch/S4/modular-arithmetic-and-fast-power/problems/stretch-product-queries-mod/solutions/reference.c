#include <stdio.h>
#include <stdlib.h>

#define MOD 1000000007LL

/* base^exp mod MOD; base < MOD, so every product fits in long long */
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
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    long long *ipre = malloc(sizeof(long long) * (size_t)(n + 1));
    pre[0] = 1;
    for (int i = 1; i <= n; i++) {
        scanf("%lld", &a[i]);
        pre[i] = pre[i - 1] * a[i] % MOD;
    }
    ipre[n] = power_mod(pre[n], MOD - 2);
    for (int i = n; i >= 1; i--) ipre[i - 1] = ipre[i] * a[i] % MOD;
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        len += (size_t)sprintf(out + len, "%lld\n", pre[r] * ipre[l - 1] % MOD);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    free(pre);
    free(ipre);
    return 0;
}
