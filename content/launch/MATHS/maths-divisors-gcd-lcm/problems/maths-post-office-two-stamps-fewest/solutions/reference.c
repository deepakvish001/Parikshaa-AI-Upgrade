#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest number of stamps that make exactly c, or -1. */
long long fewest_stamps(long long a, long long b, long long c) {
    if (a < b) { long long swap = a; a = b; b = swap; }
    long long r0 = a, r1 = b, s0 = 1, s1 = 0;
    while (r1) {
        long long q = r0 / r1;
        long long r = r0 - q * r1, s = s0 - q * s1;
        r0 = r1; r1 = r; s0 = s1; s1 = s;
    }
    if (c % r0) return -1;
    long long step = b / r0;
    long long x = (c / r0) % step * ((s0 % step + step) % step) % step;
    long long most = c / a;
    if (x > most) return -1;
    x += (most - x) / step * step;
    return x + (c - a * x) / b;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, c;
        if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return 0;
        printf("%lld\n", fewest_stamps(a, b, c));
    }
    return 0;
}
