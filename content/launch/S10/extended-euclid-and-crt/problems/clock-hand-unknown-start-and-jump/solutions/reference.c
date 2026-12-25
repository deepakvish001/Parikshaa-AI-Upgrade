#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long hcf(long long a, long long b) {
    while (b) {
        long long x = a % b;
        a = b;
        b = x;
    }
    return a;
}

static long long inverse(long long a, long long m) {
    long long r0 = m, r1 = a % m, t0 = 0, t1 = 1;
    while (r1) {
        long long q = r0 / r1, x = r0 - q * r1;
        r0 = r1;
        r1 = x;
        x = t0 - q * t1;
        t0 = t1;
        t1 = x;
    }
    return t0 < 0 ? t0 + m : t0;
}

static long long times(long long a, long long b, long long m) {
    return (long long)((__int128)a * b % m);
}

/* after k[i] ticks the hand is on v[i]. Writes the number of pairs (s, a) and the smallest s, or 0 and -1. */
void settings(long long m, int n, const long long* k, const long long* v, long long* count, long long* smallest) {
    long long x = 0, L = 1;
    *count = 0;
    *smallest = -1;
    for (int i = 0; i < n; i++) {
        long long d = (k[i] % m - k[0] % m + m) % m;
        long long e = (v[i] - v[0] + m) % m;
        long long g = hcf(d, m);
        if (e % g) return;
        long long q = m / g;
        long long want = times(e / g % q, inverse(d / g, q), q);
        long long common = hcf(L, q);
        if ((want - x) % common) return;
        long long step = q / common;
        long long diff = (want - x) / common % step;
        if (diff < 0) diff += step;
        x += L * times(diff, inverse(L / common, step), step);
        L *= step;
    }
    long long first = k[0] % m;
    long long start = (v[0] - times(x, first, m) + m) % m;
    *count = m / L;
    *smallest = start % hcf(times(L, first, m), m);
}

int main(void) {
    long long m;
    int n;
    if (scanf("%lld %d", &m, &n) != 2) return 0;
    long long* k = (long long*)malloc(n * sizeof(long long));
    long long* v = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &k[i], &v[i]);
    long long count, smallest;
    settings(m, n, k, v, &count, &smallest);
    printf("%lld %lld\n", count, smallest);
    free(k);
    free(v);
    return 0;
}
