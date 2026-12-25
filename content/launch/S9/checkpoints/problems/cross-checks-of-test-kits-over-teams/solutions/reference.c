#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total_checks(int n, int k) {
    const long long mod = 1000000007;
    long long* fact = (long long*)calloc(n + 1, sizeof(long long));
    long long* inv = (long long*)calloc(n + 1, sizeof(long long));
    long long* pick = (long long*)calloc(n + 1, sizeof(long long));
    char* composite = (char*)calloc(n + 1, 1);
    int* primes = (int*)calloc(n + 1, sizeof(int));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, result = 1;
    while (e > 0) {
        if (e & 1) result = result * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = result;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    for (int m = k; m <= n; m++) pick[m] = fact[m] * inv[k] % mod * inv[m - k] % mod;
    int count = 0;
    for (int i = 2; i <= n; i++) {
        if (composite[i]) continue;
        primes[count++] = i;
        for (long long j = 1LL * i * i; j <= n; j += i) composite[j] = 1;
    }
    long long every = pick[n], total = 0;
    for (int i = 0; i < count; i++) {
        int a = n / primes[i];
        total = (total + every - pick[n - a] + mod) % mod;
        long long both = 0;
        for (int j = i + 1; j < count; j++) {
            int q = primes[j], b = n / q;
            both = (both + every - pick[n - a] - pick[n - b] + pick[n - a - b + a / q] + 2 * mod) % mod;
        }
        total = (total + 2 * both) % mod;
    }
    free(fact);
    free(inv);
    free(pick);
    free(composite);
    free(primes);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    printf("%lld\n", total_checks(n, k));
    return 0;
}
