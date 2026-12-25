#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long x, long long y) {
    while (y) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

/* Smallest n with p/q = m / b^n for a whole m, or -1. */
int levels_needed(long long p, long long q, long long b) {
    q /= common(q, p);
    int levels = 0;
    long long g = common(q, b);
    while (g > 1) {
        q /= g;
        levels++;
        g = common(q, b);
    }
    return q == 1 ? levels : -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long p, q, b;
        if (scanf("%lld %lld %lld", &p, &q, &b) != 3) return 0;
        printf("%d\n", levels_needed(p, q, b));
    }
    return 0;
}
