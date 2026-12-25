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

static long long floor_div(long long x, long long y) {
    return x / y - (x % y < 0 ? 1 : 0);
}
/* Counts t in [lo, hi] with t % p == a that has a small strike within w minutes. */
long long heard_together(long long p, long long a, long long q, long long b, long long w, long long lo, long long hi) {
    if (2 * w + 1 >= q) return floor_div(hi - a, p) - floor_div(lo - 1 - a, p);
    long long g = gcd_of(p, q);
    long long step = q / g;
    long long every = p * step;
    long long inv = modinv(p / g, step);
    long long total = 0;
    for (long long e = -w; e <= w; e++) {
        long long diff = b + e - a;
        if (diff % g) continue;
        long long k = (diff / g % step + step) % step * inv % step;
        long long first = a + p * k;
        total += floor_div(hi - first, every) - floor_div(lo - 1 - first, every);
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long p, a, q, b, w, lo, hi;
        if (scanf("%lld %lld %lld %lld %lld %lld %lld", &p, &a, &q, &b, &w, &lo, &hi) != 7) return 0;
        printf("%lld\n", heard_together(p, a, q, b, w, lo, hi));
    }
    return 0;
}
