#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the sum of the largest free run over all choices, modulo 1000000007. */
long long gap_total(int n, int k) {
    long long mod = 1000000007;
    long long* fact = (long long*)malloc((n + 2) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 2) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n + 1; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n + 1], result = 1;
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) result = result * base % mod;
        base = base * base % mod;
    }
    inv[n + 1] = result;
    for (int i = n + 1; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    int spare = n - k;
    long long every = fact[n] * inv[k] % mod * inv[spare] % mod;
    long long total = 0;
    for (int limit = 0; limit < spare; limit++) {
        long long fit = 0;
        for (int j = 0; j <= k + 1; j++) {
            long long rest = spare - (long long)j * (limit + 1);
            if (rest < 0) break;
            long long term = fact[k + 1] * inv[j] % mod * inv[k + 1 - j] % mod * fact[rest + k] % mod * inv[rest] % mod * inv[k] % mod;
            fit = (fit + (j & 1 ? mod - term : term)) % mod;
        }
        total = (total + every - fit + mod) % mod;
    }
    free(fact); free(inv);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    printf("%lld\n", gap_total(n, k));
    return 0;
}
