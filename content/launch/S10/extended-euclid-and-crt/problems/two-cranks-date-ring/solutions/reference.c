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
/* Returns the least max(|x|, |y|) with a*x + b*y == d, or -1. */
long long least_minutes(long long a, long long b, long long d) {
    long long g = gcd_of(a, b);
    if (d % g) return -1;
    a /= g;
    b /= g;
    d /= g;
    long long x0 = d % b * modinv(a, b) % b;
    long long y0 = (d - a * x0) / b;
    long long near = (y0 - x0) / (a + b);
    if ((y0 - x0) % (a + b) < 0) near--;
    long long best = -1;
    for (long long k = near; k <= near + 1; k++) {
        long long u = llabs(x0 + k * b), v = llabs(y0 - k * a);
        long long cost = u > v ? u : v;
        if (best < 0 || cost < best) best = cost;
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, d;
        if (scanf("%lld %lld %lld", &a, &b, &d) != 3) return 0;
        printf("%lld\n", least_minutes(a, b, d));
    }
    return 0;
}
