#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

long long phi(long long x) {
    long long result = x;
    for (long long p = 2; p * p <= x; p++) {
        if (x % p == 0) {
            while (x % p == 0) x /= p;
            result -= result / p;
        }
    }
    if (x > 1) result -= result / x;
    return result;
}

int count_patterns(int n, int h) {
    if (n % 2) return 0;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % MOD;
    long long total = 0;
    for (int size = 2; size <= n; size += 2) {
        if (n % size) continue;
        long long inside = 0;
        for (int side = 0; side < 2; side++) {
            int period = h + 2 - side;
            long long part = 0;
            for (long long j = (size / 2) % period; j <= size; j += period) part = (part + inv[j] * inv[size - j]) % MOD;
            long long weighted = part * period % MOD;
            inside = (inside + (side ? MOD - weighted : weighted)) % MOD;
        }
        total = (total + phi(n / size) * fact[size] % MOD * inside) % MOD;
    }
    free(fact);
    free(inv);
    return (int)(total * power(n, MOD - 2) % MOD);
}

int main(void) {
    int n, h;
    if (scanf("%d %d", &n, &h) != 2) return 0;
    printf("%d\n", count_patterns(n, h));
    return 0;
}
