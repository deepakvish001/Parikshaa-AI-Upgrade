#include <stdio.h>
#include <stdlib.h>
#include <math.h>

typedef unsigned long long u64;

u64 mulmod(u64 a, u64 b, u64 m) {
    return (unsigned __int128)a * b % m;
}

u64 powmod(u64 a, u64 e, u64 m) {
    u64 r = 1 % m;
    a %= m;
    while (e) {
        if (e & 1) r = mulmod(r, a, m);
        a = mulmod(a, a, m);
        e >>= 1;
    }
    return r;
}

int isPrime(u64 n) {
    static const u64 bases[12] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};
    if (n < 2) return 0;
    for (int i = 0; i < 12; i++)
        if (n % bases[i] == 0) return n == bases[i];
    u64 d = n - 1;
    int s = 0;
    while (!(d & 1)) d >>= 1, s++;
    for (int i = 0; i < 12; i++) {
        u64 x = powmod(bases[i], d, n);
        if (x == 1 || x == n - 1) continue;
        int good = 0;
        for (int j = 1; j < s && !good; j++) {
            x = mulmod(x, x, n);
            good = x == n - 1;
        }
        if (!good) return 0;
    }
    return 1;
}

static int primes[80000];
static int primeCount = 0;

void sieve(void) {
    static char composite[1000001];
    for (long long p = 2; p <= 1000000; p++) {
        if (composite[p]) continue;
        primes[primeCount++] = p;
        for (long long m = p * p; m <= 1000000; m += p) composite[m] = 1;
    }
}

/* Writes the number of shapes and of unbroken shapes. */
void floor_shapes(long long order, long long* shapes, long long* unbroken) {
    if (primeCount == 0) sieve();
    u64 n = order;
    long long divisors = 1;
    int kinds = 0;
    for (int i = 0; i < primeCount; i++) {
        u64 p = primes[i];
        if (p * p * p > n) break;
        if (n % p == 0) {
            int e = 0;
            while (n % p == 0) n /= p, e++;
            divisors *= e + 1;
            kinds++;
        }
    }
    if (n > 1) {
        u64 r = sqrtl((long double)n);
        while (r * r > n) r--;
        while ((r + 1) * (r + 1) <= n) r++;
        if (isPrime(n)) divisors *= 2, kinds++;
        else if (r * r == n) divisors *= 3, kinds++;
        else divisors *= 4, kinds += 2;
    }
    *shapes = (divisors + 1) / 2;
    *unbroken = 1LL << (kinds > 1 ? kinds - 1 : 0);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, shapes, unbroken;
        scanf("%lld", &n);
        floor_shapes(n, &shapes, &unbroken);
        printf("%lld %lld\n", shapes, unbroken);
    }
    return 0;
}
