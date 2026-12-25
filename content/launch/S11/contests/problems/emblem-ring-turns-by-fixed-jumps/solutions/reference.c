#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MODV 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    b %= MODV;
    while (e > 0) {
        if (e & 1) r = r * b % MODV;
        b = b * b % MODV;
        e >>= 1;
    }
    return r;
}

long long distinct_badges(long long n, long long s, long long k) {
    long long a = n, b = s;
    while (b) {
        long long c = a % b;
        a = b;
        b = c;
    }
    long long g = a, len = n / g;
    static long long d[5000], f[5000];
    int size = 1;
    d[0] = 1;
    f[0] = 1;
    long long rest = len;
    for (long long p = 2; rest > 1; p++) {
        if (p * p > rest) p = rest;
        if (rest % p) continue;
        int old = size;
        long long pw = 1;
        while (rest % p == 0) {
            rest /= p;
            pw *= p;
            for (int i = 0; i < old; i++) {
                d[size] = d[i] * pw;
                f[size] = f[i] * (pw / p) * (p - 1);
                size++;
            }
        }
    }
    long long total = 0;
    for (int i = 0; i < size; i++) total = (total + f[i] % MODV * power(k, g * (len / d[i]))) % MODV;
    return total * power(len, MODV - 2) % MODV;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, s, k;
        scanf("%lld %lld %lld", &n, &s, &k);
        printf("%lld\n", distinct_badges(n, s, k));
    }
    return 0;
}
