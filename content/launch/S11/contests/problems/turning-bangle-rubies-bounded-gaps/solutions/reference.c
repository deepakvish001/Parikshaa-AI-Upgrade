#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

long long power(long long x, long long e) {
    long long r = 1;
    for (; e; e >>= 1, x = x * x % MOD)
        if (e & 1) r = r * x % MOD;
    return r;
}

/* Returns the number of designs modulo 998244353. */
long long count_bangles(int n, int m, int a, int b) {
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inverse = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inverse[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    long long total = 0, width = b - a + 1;
    for (int d = 1; d <= m; d++) {
        if (m % d || n % d) continue;
        long long parts = m / d;
        long long spare = n / d - parts - parts * a;
        if (spare < 0) continue;
        int phi = d, rest = d;
        for (int p = 2; p * p <= rest; p++) {
            if (rest % p == 0) {
                phi -= phi / p;
                while (rest % p == 0) rest /= p;
            }
        }
        if (rest > 1) phi -= phi / rest;
        long long ways = 0;
        for (long long j = 0; j <= parts && j <= spare / width; j++) {
            long long top = spare - j * width + parts - 1;
            long long term = fact[parts] * inverse[j] % MOD * inverse[parts - j] % MOD * (fact[top] * inverse[parts - 1] % MOD * inverse[top - parts + 1] % MOD) % MOD;
            ways = (ways + (j & 1 ? MOD - term : term)) % MOD;
        }
        total = (total + phi * ways) % MOD;
    }
    free(fact);
    free(inverse);
    return total * power(m, MOD - 2) % MOD;
}

int main(void) {
    int n, m, a, b;
    if (scanf("%d %d %d %d", &n, &m, &a, &b) != 4) return 0;
    printf("%lld\n", count_bangles(n, m, a, b));
    return 0;
}
