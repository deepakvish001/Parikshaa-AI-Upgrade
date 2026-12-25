#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* Return the sum of i^k over 1 <= i <= n with gcd(i, m) = 1, modulo 998244353. */
long long total_loudness(long long n, long long m, int k) {
    static long long value[2010], inverse[2010], weight[2010], after[2010], ds[1024];
    static int signs[1024];
    int top = k + 1;
    value[0] = 0;
    for (int i = 1; i <= top; i++) value[i] = (value[i - 1] + power(i, k)) % MOD;
    long long fact = 1;
    for (int i = 2; i <= top; i++) fact = fact * i % MOD;
    inverse[top] = power(fact, MOD - 2);
    for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    for (int i = 0; i <= top; i++) {
        weight[i] = value[i] * inverse[i] % MOD * inverse[top - i] % MOD;
        if ((top - i) % 2) weight[i] = (MOD - weight[i]) % MOD;
    }
    ds[0] = 1;
    signs[0] = 1;
    int size = 1;
    long long rest = m;
    for (long long p = 2; rest > 1; p++) {
        if (p * p > rest) p = rest;
        if (rest % p) continue;
        while (rest % p == 0) rest /= p;
        for (int i = 0; i < size; i++) {
            ds[size + i] = ds[i] * p;
            signs[size + i] = -signs[i];
        }
        size *= 2;
    }
    long long total = 0;
    for (int t = 0; t < size; t++) {
        long long x = (n / ds[t]) % MOD;
        after[top + 1] = 1;
        for (int i = top; i >= 0; i--) after[i] = after[i + 1] * ((x - i + MOD) % MOD) % MOD;
        long long before = 1, result = 0;
        for (int i = 0; i <= top; i++) {
            result = (result + weight[i] * before % MOD * after[i + 1]) % MOD;
            before = before * ((x - i + MOD) % MOD) % MOD;
        }
        total = (total + signs[t] * power(ds[t], k) * result % MOD + MOD) % MOD;
    }
    return total;
}

int main(void) {
    long long n, m;
    int k;
    if (scanf("%lld %lld %d", &n, &m, &k) != 3) return 0;
    printf("%lld\n", total_loudness(n, m, k));
    return 0;
}
