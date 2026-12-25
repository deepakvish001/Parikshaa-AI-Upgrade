#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long powmod(long long base, long long e, long long mod) {
    long long result = 1 % mod;
    base %= mod;
    while (e > 0) {
        if (e & 1) result = (long long)((__int128)result * base % mod);
        base = (long long)((__int128)base * base % mod);
        e >>= 1;
    }
    return result;
}
static int prime_powers(long long v, long long* ps, int* es) {
    int len = 0;
    for (long long d = 2; d * d <= v; d++) {
        if (v % d) continue;
        int e = 0;
        while (v % d == 0) v /= d, e++;
        ps[len] = d;
        es[len++] = e;
    }
    if (v > 1) {
        ps[len] = v;
        es[len++] = 1;
    }
    return len;
}

/* Stirring turns x into a*x mod m, gcd(a, m) = 1. Returns the number of loops of length at most t. */
long long short_loops(long long m, long long a, long long t) {
    static long long D[20000], F[20000], K[20000];
    long long ps[64], qs[64];
    int es[64], fs[64], len = 1;
    D[0] = F[0] = K[0] = 1;
    int np = prime_powers(m, ps, es);
    for (int i = 0; i < np; i++) {
        long long p = ps[i], order = p - 1;
        int nq = prime_powers(p - 1, qs, fs);
        for (int j = 0; j < nq; j++)
            while (order % qs[j] == 0 && powmod(a, order / qs[j], p) == 1) order /= qs[j];
        int old = len;
        long long power = 1;
        for (int j = 0; j < es[i]; j++) {
            power *= p;
            while (powmod(a, order, power) != 1 % power) order *= p;
            long long phi = power / p * (p - 1);
            for (int g = 0; g < old; g++) {
                long long x = K[g], y = order;
                while (y) {
                    long long r = x % y;
                    x = y;
                    y = r;
                }
                D[len] = D[g] * power;
                F[len] = F[g] * phi;
                K[len++] = K[g] / x * order;
            }
        }
    }
    long long total = 0;
    for (int g = 0; g < len; g++)
        if (K[g] <= t) total += F[g] / K[g];
    return total;
}

int main(void) {
    long long m, a, t;
    if (scanf("%lld %lld %lld", &m, &a, &t) != 3) return 0;
    printf("%lld\n", short_loops(m, a, t));
    return 0;
}
