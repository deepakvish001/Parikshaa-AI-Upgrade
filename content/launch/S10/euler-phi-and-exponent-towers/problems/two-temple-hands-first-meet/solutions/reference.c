#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long mul_mod(long long x, long long y, long long mod) {
    return (long long)((__int128)x * y % mod);
}
static long long pow_mod(long long b, long long e, long long mod) {
    long long r = 1 % mod;
    b %= mod;
    while (e > 0) {
        if (e & 1) r = mul_mod(r, b, mod);
        b = mul_mod(b, b, mod);
        e >>= 1;
    }
    return r;
}
static int prime_powers(long long n, long long* primes, int* exps) {
    int count = 0;
    for (long long p = 2; p * p <= n; p += (p == 2 ? 1 : 2)) {
        if (n % p) continue;
        int e = 0;
        while (n % p == 0) n /= p, e++;
        primes[count] = p;
        exps[count++] = e;
    }
    if (n > 1) {
        primes[count] = n;
        exps[count++] = 1;
    }
    return count;
}

long long first_meet(long long m, long long a, long long b) {
    long long x = 1 % m, y = 1 % m;
    for (int t = 1; t <= 45; t++) {
        x = mul_mod(x, a % m, m);
        y = mul_mod(y, b % m, m);
        if (x == y) return t;
    }
    long long primes[64];
    int exps[64];
    int count = prime_powers(m, primes, exps);
    long long rest = 1, phi = 1;
    for (int i = 0; i < count; i++) {
        long long p = primes[i];
        int in_a = a % p == 0, in_b = b % p == 0;
        if (in_a != in_b) return -1;
        if (!in_a) {
            long long power = 1;
            for (int j = 0; j < exps[i]; j++) power *= p;
            rest *= power;
            phi *= power / p * (p - 1);
        }
    }
    long long x0 = 1, x1 = 0, r0 = b % rest, r1 = rest;
    while (r1) {
        long long t = r0 / r1;
        long long r = r0 - t * r1;
        r0 = r1;
        r1 = r;
        long long z = x0 - t * x1;
        x0 = x1;
        x1 = z;
    }
    long long inverse = ((x0 % rest) + rest) % rest;
    long long ratio = mul_mod(a % rest, inverse, rest);
    long long order = phi;
    count = prime_powers(phi, primes, exps);
    for (int i = 0; i < count; i++)
        while (order % primes[i] == 0 && pow_mod(ratio, order / primes[i], rest) == 1 % rest) order /= primes[i];
    return order * (45 / order + 1);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long m, a, b;
        scanf("%lld %lld %lld", &m, &a, &b);
        printf("%lld\n", first_meet(m, a, b));
    }
    return 0;
}
