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
static long long gcd_of(long long x, long long y) {
    while (y) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

long long count_rounds(long long m, long long a) {
    long long rest = m;
    for (long long g = gcd_of(rest, a); g > 1; g = gcd_of(rest, a)) rest /= g;
    static long long phis[8000], orders[8000];
    int size = 1;
    phis[0] = orders[0] = 1;
    long long primes[64], inner[64];
    int exps[64], inner_exps[64];
    int count = prime_powers(rest, primes, exps);
    for (int k = 0; k < count; k++) {
        long long p = primes[k], order = p - 1;
        int parts = prime_powers(p - 1, inner, inner_exps);
        for (int i = 0; i < parts; i++)
            while (order % inner[i] == 0 && pow_mod(a, order / inner[i], p) == 1) order /= inner[i];
        int old = size;
        long long power = p, phi = p - 1;
        for (int j = 0; j < exps[k]; j++) {
            if (pow_mod(a, order, power) != 1) order *= p;
            for (int i = 0; i < old; i++) {
                phis[size] = phis[i] * phi;
                orders[size] = orders[i] / gcd_of(orders[i], order) * order;
                size++;
            }
            if (j + 1 < exps[k]) power *= p, phi *= p;
        }
    }
    long long total = 0;
    for (int i = 0; i < size; i++) total += phis[i] / orders[i];
    return total;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long m, a;
        scanf("%lld %lld", &m, &a);
        printf("%lld\n", count_rounds(m, a));
    }
    return 0;
}
