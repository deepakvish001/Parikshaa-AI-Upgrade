#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long gcd_of(long long a, long long b) {
    while (b) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long inverse_of(long long a, long long m) {
    long long old = a % m, cur = m, x = 1, y = 0;
    while (cur) {
        long long q = old / cur, r = old - q * cur, z = x - q * y;
        old = cur, cur = r, x = y, y = z;
    }
    return ((x % m) + m) % m;
}

/* Returns the earliest handover minute, or -1. */
long long first_handover(long long s, long long a, long long t, long long b, long long d) {
    long long g = gcd_of(a, b), step = b / g;
    long long inv = step > 1 ? inverse_of(a / g, step) : 0;
    long long best = -1;
    for (long long diff = -d + ((s - t + d) % g + g) % g; diff <= d; diff += g) {
        long long need = t + diff - s;
        long long i = ((need / g % step + step) % step) * inv % step;
        long long low = need > 0 ? (need + a - 1) / a : 0;
        if (i < low) i += (low - i + step - 1) / step * step;
        long long x = s + i * a;
        long long later = diff < 0 ? x - diff : x;
        if (best < 0 || later < best) best = later;
    }
    return best;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long s, a, t, b, d;
        scanf("%lld %lld %lld %lld %lld", &s, &a, &t, &b, &d);
        printf("%lld\n", first_handover(s, a, t, b, d));
    }
    return 0;
}
