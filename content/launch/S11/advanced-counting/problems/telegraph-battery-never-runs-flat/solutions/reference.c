#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_days(long long s, long long a, long long b, long long k) {
    const long long mod = 1000000007;
    long long end = s + a - k * b;
    if (end < 0) return 0;
    int n = (int)(a + b);
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = r;
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    long long good = fact[n] * inv[a] % mod * inv[b] % mod;
    for (long long j = 0; j <= b && end + 1 + j * k <= a; j++) {
        long long length = end + 1 + j * (k + 1);
        long long first = (end + 1) * fact[length - 1] % mod * inv[j] % mod * inv[length - j] % mod;
        long long rest = fact[n - length] * inv[b - j] % mod * inv[n - length - b + j] % mod;
        good = (good - first * rest % mod + mod) % mod;
    }
    free(fact);
    free(inv);
    return (int)good;
}

int main(void) {
    long long s, a, b, k;
    if (scanf("%lld %lld %lld %lld", &s, &a, &b, &k) != 4) return 0;
    printf("%d\n", count_days(s, a, b, k));
    return 0;
}
