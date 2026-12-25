#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1000000007LL

long long power(long long b, long long e, long long mod) {
    long long r = 1 % mod;
    b %= mod;
    for (; e > 0; e >>= 1) {
        if (e & 1) r = r * b % mod;
        b = b * b % mod;
    }
    return r;
}

long long common(long long a, long long b) {
    while (b) {
        long long c = a % b;
        a = b;
        b = c;
    }
    return a;
}

/* writes the primes of x and their exponents, returns how many primes there are */
int factorize(long long x, long long* prime, int* exponent) {
    int found = 0;
    for (long long p = 2; p * p <= x; p++) {
        if (x % p) continue;
        prime[found] = p;
        exponent[found] = 0;
        while (x % p == 0) x /= p, exponent[found]++;
        found++;
    }
    if (x > 1) {
        prime[found] = x;
        exponent[found++] = 1;
    }
    return found;
}

/* the smallest t >= 1 with g^t = 1 modulo q, a power of the prime p */
long long order_of(long long g, long long p, long long q) {
    long long t = q / p * (p - 1), prime[20];
    int exponent[20];
    int found = factorize(p - 1, prime, exponent);
    prime[found++] = p;
    for (int i = 0; i < found; i++)
        while (t % prime[i] == 0 && power(g, t / prime[i], q) == 1) t /= prime[i];
    return t;
}

/* Return the largest number of patterns with no two alike, modulo P. */
long long count_patterns(long long m, long long g, long long k) {
    static long long len[2000], phi[2000], turn[2000], ways[2000];
    long long prime[20];
    int exponent[20], groups = 1, turns = 1;
    len[0] = phi[0] = 1; /* for each divisor d of m: order of g modulo d, phi(d) */
    int found = factorize(m, prime, exponent);
    for (int a = 0; a < found; a++) {
        int old = groups;
        long long q = 1, p = prime[a];
        for (int i = 1; i <= exponent[a]; i++) {
            q *= p;
            long long t = order_of(g, p, q), h = q / p * (p - 1);
            for (int j = 0; j < old; j++) {
                len[groups] = len[j] / common(len[j], t) * t;
                phi[groups++] = phi[j] * h;
            }
        }
    }
    int kinds = 0; /* merge equal lengths: phi[j] becomes the number of cycles */
    long long R = 1;
    for (int j = 0; j < groups; j++) {
        long long r = len[j], many = phi[j] / r;
        int at = 0;
        while (at < kinds && len[at] != r) at++;
        if (at == kinds) {
            len[kinds] = r;
            phi[kinds++] = 0;
        }
        phi[at] += many;
        if (r > R) R = r;
    }
    turn[0] = ways[0] = 1; /* for each divisor f of R: f and phi(f) */
    found = factorize(R, prime, exponent);
    for (int a = 0; a < found; a++) {
        int old = turns;
        long long q = 1, p = prime[a];
        for (int i = 1; i <= exponent[a]; i++) {
            q *= p;
            for (int j = 0; j < old; j++) {
                turn[turns] = turn[j] * q;
                ways[turns++] = ways[j] * (q / p * (p - 1));
            }
        }
    }
    long long total = 0;
    for (int j = 0; j < turns; j++) {
        long long parts = 0;
        for (int at = 0; at < kinds; at++) parts += phi[at] * common(len[at], R / turn[j]);
        total = (total + ways[j] % P * power(k, parts, P)) % P;
    }
    return total * power(R, P - 2, P) % P;
}

int main(void) {
    long long m, g, k;
    if (scanf("%lld %lld %lld", &m, &g, &k) != 3) return 0;
    printf("%lld\n", count_patterns(m, g, k));
    return 0;
}
