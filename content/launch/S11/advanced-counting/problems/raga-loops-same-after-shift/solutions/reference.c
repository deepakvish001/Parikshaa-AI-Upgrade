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

long long count_loops(long long n, long long k) {
    long long total = 0;
    for (long long d = 1; d * d <= n; d++) {
        if (n % d != 0) continue;
        long long both[2] = {d, n / d};
        int copies = d * d == n ? 1 : 2;
        for (int i = 0; i < copies; i++) {
            long long ring = both[i];
            long long x = ring, y = k;
            while (y) {
                long long t = x % y;
                x = y;
                y = t;
            }
            total = (total + phi(ring) * x % MOD * power(k % MOD, n / ring)) % MOD;
        }
    }
    return total * power(n % MOD * (k % MOD) % MOD, MOD - 2) % MOD;
}

int main(void) {
    long long n, k;
    if (scanf("%lld %lld", &n, &k) != 2) return 0;
    printf("%lld\n", count_loops(n, k));
    return 0;
}
