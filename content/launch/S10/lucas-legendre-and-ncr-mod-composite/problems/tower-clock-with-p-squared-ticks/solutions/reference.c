#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power(long long x, long long e, long long m) {
    long long r = 1;
    for (x %= m; e > 0; e >>= 1, x = x * x % m)
        if (e & 1) r = r * x % m;
    return r;
}

/* For each query i, write the hour and the minute. */
void clock_readings(long long p, int t, const long long* n, const long long* k, int* hour, int* minute) {
    static long long fact[30001], harmonic[30001], inverse[30001];
    long long mod = p * p;
    fact[0] = inverse[1] = 1;
    harmonic[0] = 0;
    for (long long i = 1; i < p; i++) {
        if (i > 1) inverse[i] = (p - p / i) * inverse[p % i] % p;
        fact[i] = fact[i - 1] * i % mod;
        harmonic[i] = (harmonic[i - 1] + inverse[i]) % p;
    }
    for (int j = 0; j < t; j++) {
        long long args[3] = {n[j], k[j], n[j] - k[j]}, unit[3], blocks[3];
        for (int s = 0; s < 3; s++) {
            long long m = args[s], u = 1, total = 0;
            while (m) {
                long long q = m / p, r = m % p;
                u = u * fact[r] % mod * ((1 + q % p * p * harmonic[r]) % mod) % mod;
                total += q;
                m = q;
            }
            unit[s] = u, blocks[s] = total;
        }
        long long v = blocks[0] - blocks[1] - blocks[2];
        long long value = 0;
        if (v < 2) {
            long long below = unit[1] * unit[2] % mod;
            long long u = unit[0] * power(below, p * (p - 1) - 1, mod) % mod;
            u = u * power(fact[p - 1], v, mod) % mod;
            value = u * (v ? p : 1) % mod;
        }
        hour[j] = (int)(value / p);
        minute[j] = (int)(value % p);
    }
}

int main(void) {
    long long p;
    int t;
    if (scanf("%lld %d", &p, &t) != 2) return 0;
    long long* n = (long long*)malloc(t * sizeof(long long));
    long long* k = (long long*)malloc(t * sizeof(long long));
    int* hour = (int*)malloc(t * sizeof(int));
    int* minute = (int*)malloc(t * sizeof(int));
    for (int i = 0; i < t; i++) scanf("%lld %lld", &n[i], &k[i]);
    clock_readings(p, t, n, k, hour, minute);
    for (int i = 0; i < t; i++) printf("%d %d\n", hour[i], minute[i]);
    free(n);
    free(k);
    free(hour);
    free(minute);
    return 0;
}
