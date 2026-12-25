#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long gcd_of(long long a, long long b) {
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static long long modinv(long long a, long long m) {
    long long r0 = a % m, r1 = m, s0 = 1, s1 = 0;
    while (r1) {
        long long q = r0 / r1, t = r0 - q * r1;
        r0 = r1;
        r1 = t;
        t = s0 - q * s1;
        s0 = s1;
        s1 = t;
    }
    return (s0 % m + m) % m;
}

static int one_dial(long long m, long long a, long long diff, long long* r, long long* period) {
    long long g = gcd_of(a, m);
    if (diff % g) return 0;
    *period = m / g;
    *r = diff / g % *period * modinv(a / g, *period) % *period;
    return 1;
}
/* Returns the first tick k >= 0 with both hands on their marks, or -1. */
long long first_tick(long long m, long long a, long long s, long long u, long long n, long long b, long long t, long long v) {
    long long r1, m1, r2, m2;
    if (!one_dial(m, a, (u - s + m) % m, &r1, &m1)) return -1;
    if (!one_dial(n, b, (v - t + n) % n, &r2, &m2)) return -1;
    long long g = gcd_of(m1, m2);
    if ((r2 - r1) % g) return -1;
    long long step = m2 / g;
    long long k = ((r2 - r1) / g % step + step) % step * modinv(m1 / g, step) % step;
    return r1 + m1 * k;
}

int main(void) {
    int cases;
    if (scanf("%d", &cases) != 1) return 0;
    while (cases--) {
        long long m, a, s, u, n, b, t, v;
        if (scanf("%lld %lld %lld %lld %lld %lld %lld %lld", &m, &a, &s, &u, &n, &b, &t, &v) != 8) return 0;
        printf("%lld\n", first_tick(m, a, s, u, n, b, t, v));
    }
    return 0;
}
