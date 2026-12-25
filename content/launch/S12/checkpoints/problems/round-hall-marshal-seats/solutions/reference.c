#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007;

static long long power(long long x, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, x = x * x % MOD)
        if (e & 1) r = r * x % MOD;
    return r;
}

int count_plans(int n, int k, int a, int b) {
    long long spare = n - (long long)k * (a + 1);
    if (spare < 0) return 0;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long step = b - a + 1, ways = 0;
    for (long long j = 0; j <= k && j <= spare / step; j++) {
        long long top = spare - j * step + k - 1;
        long long term = fact[k] * inv[j] % MOD * inv[k - j] % MOD * fact[top] % MOD * inv[k - 1] % MOD * inv[top - k + 1] % MOD;
        ways = (ways + (j % 2 ? MOD - term : term)) % MOD;
    }
    free(fact);
    free(inv);
    return (int)(ways * n % MOD * power(k, MOD - 2) % MOD);
}

int main(void) {
    int n, k, a, b;
    if (scanf("%d %d %d %d", &n, &k, &a, &b) != 4) return 0;
    printf("%d\n", count_plans(n, k, a, b));
    return 0;
}
