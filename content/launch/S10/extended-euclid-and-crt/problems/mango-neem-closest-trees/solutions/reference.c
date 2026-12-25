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
/* Returns d, the smallest distance, and writes the smallest mango position with it. */
long long closest_trees(long long p, long long r1, long long q, long long r2, long long* position) {
    long long g = gcd_of(p, q);
    long long e = ((r2 - r1) % g + g) % g;
    long long d = e < g - e ? e : g - e;
    long long step = q / g;
    long long every = p * step;
    long long inv = modinv(p / g, step);
    long long best = -1;
    for (int side = 0; side < 2; side++) {
        long long delta = side ? -d : d;
        long long want = r2 - delta - r1;
        if (want % g) continue;
        long long x = r1 + p * ((want / g % step + step) % step * inv % step);
        if (x + delta < 0) x += every;
        if (best < 0 || x < best) best = x;
    }
    *position = best;
    return d;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long p, r1, q, r2, x;
        if (scanf("%lld %lld %lld %lld", &p, &r1, &q, &r2) != 4) return 0;
        long long d = closest_trees(p, r1, q, r2, &x);
        printf("%lld %lld\n", d, x);
    }
    return 0;
}
