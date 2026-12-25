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
/* Counts x, y >= 0 with a*x + b*y == c and (x + y) % m == r. */
long long border_ways(long long a, long long b, long long c, long long m, long long r) {
    long long g = gcd_of(a, b);
    if (c % g) return 0;
    a /= g;
    b /= g;
    c /= g;
    long long x0 = c % b * modinv(a, b) % b;
    if (a * x0 > c) return 0;
    long long y0 = (c - a * x0) / b;
    long long last = y0 / a;
    long long d = ((b - a) % m + m) % m;
    long long need = ((r - (x0 + y0) % m) % m + m) % m;
    long long h = gcd_of(d, m);
    if (need % h) return 0;
    long long period = m / h;
    long long k0 = need / h * modinv(d / h, period) % period;
    if (k0 > last) return 0;
    return (last - k0) / period + 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, c, m, r;
        if (scanf("%lld %lld %lld %lld %lld", &a, &b, &c, &m, &r) != 5) return 0;
        printf("%lld\n", border_ways(a, b, c, m, r));
    }
    return 0;
}
