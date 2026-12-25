#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int factorise(long long x, long long* primes, int* exps) {
    int count = 0;
    for (long long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
        int e = 0;
        while (x % p == 0) x /= p, e++;
        if (e) primes[count] = p, exps[count++] = e;
    }
    if (x > 1) primes[count] = x, exps[count++] = 1;
    return count;
}

static long long mul_mod(long long a, long long b, long long m) {
    return (long long)((__int128)a * b % m);
}

static long long pow_mod(long long b, long long e, long long m) {
    long long r = 1 % m;
    b %= m;
    while (e > 0) {
        if (e & 1) r = mul_mod(r, b, m);
        b = mul_mod(b, b, m);
        e >>= 1;
    }
    return r;
}

static long long common(long long a, long long b) {
    while (b) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

/* Returns the number of rounds and writes the largest number of forwards to *wait. */
long long parcel_rounds(long long n, long long k, long long* wait) {
    static long long f[20000], o[20000];
    long long primes[64], inner[64];
    int exps[64], inner_exps[64];
    int size = 1;
    f[0] = 1, o[0] = 1, *wait = 0;
    int count = factorise(n, primes, exps);
    for (int i = 0; i < count; i++) {
        long long p = primes[i];
        int e = exps[i];
        if (k % p == 0) {
            long long inside = 0, rest = k;
            while (rest % p == 0) rest /= p, inside++;
            long long need = (e + inside - 1) / inside;
            if (need > *wait) *wait = need;
            continue;
        }
        long long order = p - 1;
        int parts = factorise(p - 1, inner, inner_exps);
        for (int j = 0; j < parts; j++)
            while (order % inner[j] == 0 && pow_mod(k, order / inner[j], p) == 1) order /= inner[j];
        long long sizes[48], orders[48], power = 1, phi = p - 1;
        sizes[0] = 1, orders[0] = 1;
        for (int j = 1; j <= e; j++) {
            power *= p;
            if (pow_mod(k, order, power) != 1 % power) order *= p;
            sizes[j] = phi, orders[j] = order;
            if (j < e) phi *= p;
        }
        for (int j = e; j >= 0; j--)
            for (int g = 0; g < size; g++) {
                long long prior = o[g];
                f[j * size + g] = f[g] * sizes[j];
                o[j * size + g] = prior / common(prior, orders[j]) * orders[j];
            }
        size *= e + 1;
    }
    long long loops = 0;
    for (int g = 0; g < size; g++) loops += f[g] / o[g];
    return loops;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k, wait;
        scanf("%lld %lld", &n, &k);
        long long loops = parcel_rounds(n, k, &wait);
        printf("%lld %lld\n", loops, wait);
    }
    return 0;
}
