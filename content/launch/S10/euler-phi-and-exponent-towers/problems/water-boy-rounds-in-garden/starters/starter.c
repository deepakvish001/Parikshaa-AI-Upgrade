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
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
