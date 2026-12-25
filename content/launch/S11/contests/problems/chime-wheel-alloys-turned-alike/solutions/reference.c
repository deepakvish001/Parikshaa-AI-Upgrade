#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long pow_mod(long long base, long long e) {
    const long long M = 1000000007;
    long long r = 1;
    base %= M;
    while (e > 0) {
        if (e & 1) r = r * base % M;
        base = base * base % M;
        e >>= 1;
    }
    return r;
}

static int phi_of(int x) {
    int result = x;
    for (int p = 2; (long long)p * p <= x; p++) {
        if (x % p == 0) {
            while (x % p == 0) x /= p;
            result -= result / p;
        }
    }
    if (x > 1) result -= result / x;
    return result;
}

/* Returns the number of different wheels modulo 1000000007. */
long long count_wheels(int n, int k) {
    const long long mod = 1000000007;
    if (k > n) return 0;
    static long long choose[505], inv[505];
    inv[1] = 1;
    for (int i = 2; i <= k; i++) inv[i] = mod - (mod / i) * inv[mod % i] % mod;
    choose[0] = 1;
    for (int i = 1; i <= k; i++) choose[i] = choose[i - 1] * (k - i + 1) % mod * inv[i] % mod;
    long long total = 0;
    for (int d = 1; (long long)d * d <= n; d++) {
        if (n % d != 0) continue;
        int pair[2] = {d, n / d};
        int count = d == n / d ? 1 : 2;
        for (int t = 0; t < count; t++) {
            int length = pair[t];
            long long ring = 0;
            for (int j = 1; j <= k; j++) {
                long long here = (pow_mod(j - 1, length) + (length % 2 ? mod + 1 - j : j - 1)) % mod;
                long long term = choose[j] * here % mod;
                ring = (ring + ((k - j) % 2 ? mod - term : term)) % mod;
            }
            total = (total + phi_of(n / length) * ring) % mod;
        }
    }
    return total * pow_mod(n, mod - 2) % mod;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    printf("%lld\n", count_wheels(n, k));
    return 0;
}
