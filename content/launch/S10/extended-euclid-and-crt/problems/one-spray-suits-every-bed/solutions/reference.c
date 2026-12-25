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

static void walk(int i, int k, long long x, long long period, long long D, const long long* m,
                 const long long* u, const long long* v, long long* best) {
    if (i == k) {
        long long shift = (x - D) % period;
        if (shift < 0) shift += period;
        long long day = D + shift;
        if (*best < 0 || day < *best) *best = day;
        return;
    }
    long long g = hcf(period, m[i]);
    long long step = m[i] / g;
    long long inv = inverse(period / g, step);
    for (int side = 0; side < 2; side++) {
        long long want = side == 0 ? u[i] : v[i];
        if ((want - x) % g) continue;
        long long d = (want - x) / g % step;
        if (d < 0) d += step;
        long long t = (long long)((__int128)d * inv % step);
        walk(i + 1, k, x + period * t, period * step, D, m, u, v, best);
    }
}

/* bed i allows day d when d % m[i] is u[i] or v[i]. Returns the first good day from D, or -1. */
long long spray_day(long long D, int k, const long long* m, const long long* u, const long long* v) {
    long long best = -1;
    walk(0, k, 0, 1, D, m, u, v, &best);
    return best;
}

int main(void) {
    int T;
    if (scanf("%d", &T) != 1) return 0;
    while (T--) {
        int k;
        long long D, m[16], u[16], v[16];
        if (scanf("%d %lld", &k, &D) != 2) return 0;
        for (int i = 0; i < k; i++) scanf("%lld %lld %lld", &m[i], &u[i], &v[i]);
        printf("%lld\n", spray_day(D, k, m, u, v));
    }
    return 0;
}
