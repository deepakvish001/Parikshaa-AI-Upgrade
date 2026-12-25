#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_of(long long b, long long e) {
    const long long mod = 1000000007LL;
    e = ((e % (mod - 1)) + (mod - 1)) % (mod - 1);
    long long r = 1;
    b %= mod;
    while (e > 0) {
        if (e & 1) r = r * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    return r;
}

/* Returns the number of good wiring plans for one telegram, modulo 1000000007. */
long long rising_plans(long long n, long long s, long long t) {
    const long long mod = 1000000007LL;
    long long m = t - s - 1;
    long long base = power_of(n, n - 3 - m);
    long long step = power_of(n + 1, m - 1);
    return base * step % mod * ((2 * n + 2 + m) % mod) % mod;
}

int main(void) {
    long long n;
    int q;
    if (scanf("%lld %d", &n, &q) != 2) return 0;
    for (int i = 0; i < q; i++) {
        long long s, t;
        if (scanf("%lld %lld", &s, &t) != 2) return 0;
        printf("%lld\n", rising_plans(n, s, t));
    }
    return 0;
}
