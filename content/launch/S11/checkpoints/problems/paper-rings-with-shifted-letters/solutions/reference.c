#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007;

static long long power_(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static long long common_(long long a, long long b) {
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

/* The number of different messages modulo 1000000007. */
long long ring_count(long long n, long long k) {
    static long long length[5000], phi[5000];
    length[0] = 1;
    phi[0] = 1;
    int size = 1;
    long long left = n;
    for (long long p = 2; left > 1; p++) {
        if (p * p > left) p = left;
        if (left % p) continue;
        int old = size;
        long long step = 1;
        while (left % p == 0) {
            left /= p;
            step *= p;
            for (int i = 0; i < old; i++) {
                length[size] = length[i] * step;
                phi[size] = phi[i] * (step / p * (p - 1));
                size++;
            }
        }
    }
    long long total = 0;
    for (int i = 0; i < size; i++) {
        long long moves = phi[i] % MOD * (common_(length[i], k) % MOD) % MOD;
        total = (total + moves * power_(k, n / length[i])) % MOD;
    }
    return total * power_(n % MOD * (k % MOD) % MOD, MOD - 2) % MOD;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        printf("%lld\n", ring_count(n, k));
    }
    return 0;
}
