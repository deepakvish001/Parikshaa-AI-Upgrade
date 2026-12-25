#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_mod(long long b, long long e, long long p) {
    long long r = 1 % p;
    for (b %= p; e; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

#define MASK ((1u << 17) - 1)
static long long key[MASK + 1], where[MASK + 1];

static unsigned slot(long long v) {
    unsigned h = ((unsigned)v * 2654435761u) >> 15;
    while (key[h] && key[h] != v) h = (h + 1) & MASK;
    return h;
}

/* Meter i says: x^k[i] mod p must be v[i]. Returns the smallest x, or -1. */
long long smallest_dial(long long p, int n, const long long* ks, const long long* vs) {
    long long g = p - 1, c = 1;
    for (int t = 0; t < n; t++) {
        long long k = ks[t], v = vs[t];
        while (k) {
            long long left = c * power_mod(power_mod(v, g / k, p), p - 2, p) % p;
            long long nk = g % k;
            g = k;
            c = v;
            k = nk;
            v = left;
        }
        if (v != 1) return -1;
    }
    if (g * g >= p - 1) {
        for (long long x = 1; x < p; x++)
            if (power_mod(x, g, p) == c) return x;
    }
    long long primes[40], rest = p - 1;
    int count = 0;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d == 0) {
            primes[count++] = d;
            while (rest % d == 0) rest /= d;
        }
    }
    if (rest > 1) primes[count++] = rest;
    long long root = 1;
    while (1) {
        int good = 1;
        for (int f = 0; f < count; f++)
            if (power_mod(root, (p - 1) / primes[f], p) == 1) good = 0;
        if (good) break;
        root++;
    }
    long long order = (p - 1) / g, base = power_mod(root, g, p);
    long long m = 1;
    while (m * m <= order) m++;
    long long value = 1;
    for (long long j = 0; j < m; j++) {
        unsigned h = slot(value);
        if (!key[h]) {
            key[h] = value;
            where[h] = j;
        }
        value = value * base % p;
    }
    long long jump = power_mod(value, p - 2, p);
    value = c;
    long long i = 0;
    while (i < m && !key[slot(value)]) {
        value = value * jump % p;
        i++;
    }
    long long x = power_mod(root, i * m + where[slot(value)], p);
    long long turn = power_mod(root, order, p), best = x;
    for (long long t = 0; t < g; t++) {
        if (x < best) best = x;
        x = x * turn % p;
    }
    return best;
}

int main(void) {
    static long long ks[2010], vs[2010];
    long long p;
    int n;
    if (scanf("%lld %d", &p, &n) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &ks[i], &vs[i]);
    printf("%lld\n", smallest_dial(p, n, ks, vs));
    return 0;
}
