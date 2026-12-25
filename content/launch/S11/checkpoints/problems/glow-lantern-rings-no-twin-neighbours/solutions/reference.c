#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power(long long x, long long e) {
    long long out = 1;
    for (x %= MOD; e > 0; e >>= 1) {
        if (e & 1) out = out * x % MOD;
        x = x * x % MOD;
    }
    return out;
}
/* Return the number of designs for n lanterns and k colours, modulo 1000000007. */
long long lantern_rings(int n, int k) {
    int primes[32];
    int size = 0, left = n;
    for (int p = 2; (long long)p * p <= left; p++) {
        if (left % p) continue;
        primes[size++] = p;
        while (left % p == 0) left /= p;
    }
    if (left > 1) primes[size++] = left;
    long long total = 0;
    for (int i = 1; (long long)i * i <= n; i++) {
        if (n % i) continue;
        int both[2] = {i, n / i};
        for (int s = 0; s < 2; s++) {
            int d = both[s], m = n / d;
            for (int j = 0; j < size; j++)
                if (m % primes[j] == 0) m -= m / primes[j];
            long long fixed_rings = (power(k - 1, d) + (d % 2 == 0 ? k - 1 : MOD - (k - 1))) % MOD;
            total = (total + m * fixed_rings) % MOD;
            if (i == n / i) break;
        }
    }
    if (n % 2 == 0) total = (total + (long long)(n / 2) * k % MOD * power(k - 1, n / 2)) % MOD;
    return total * power(2LL * n, MOD - 2) % MOD;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        printf("%lld\n", lantern_rings(n, k));
    }
    return 0;
}
