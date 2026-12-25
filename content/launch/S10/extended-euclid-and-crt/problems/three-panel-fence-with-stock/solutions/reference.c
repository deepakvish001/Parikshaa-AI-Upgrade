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
/* Counts x, y, z within stock with a*x + b*y + c*z == n. */
long long fence_ways(long long n, long long a, long long b, long long c, long long top_x, long long top_y, long long top_z) {
    long long g = gcd_of(a, b);
    long long a1 = a / g, b1 = b / g;
    long long inv = modinv(a1, b1);
    long long total = 0;
    long long last = n / c < top_z ? n / c : top_z;
    for (long long z = 0; z <= last; z++) {
        long long rest = n - c * z;
        if (rest % g) continue;
        rest /= g;
        long long need = rest - b1 * top_y;
        long long lo = need > 0 ? (need + a1 - 1) / a1 : 0;
        long long hi = rest / a1 < top_x ? rest / a1 : top_x;
        long long first = lo + ((rest % b1 * inv - lo) % b1 + b1) % b1;
        if (first <= hi) total += (hi - first) / b1 + 1;
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, a, b, c, top_x, top_y, top_z;
        if (scanf("%lld %lld %lld %lld %lld %lld %lld", &n, &a, &b, &c, &top_x, &top_y, &top_z) != 7) return 0;
        printf("%lld\n", fence_ways(n, a, b, c, top_x, top_y, top_z));
    }
    return 0;
}
