#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the number of pairs and the smallest b - a (0 and -1 when none). */
void route_pairs(long long g, long long l, long long lo, long long hi, long long* found, long long* gap) {
    *found = 0;
    *gap = -1;
    if (l % g) return;
    long long n = l / g;
    for (long long p = 1; p * p <= n; p++) {
        if (n % p == 0) {
            long long q = n / p;
            long long x = p, y = q;
            while (y) {
                long long r = x % y;
                x = y; y = r;
            }
            if (x == 1 && lo <= g * p && g * q <= hi) {
                (*found)++;
                *gap = g * (q - p);
            }
        }
    }
}

int main(void) {
    long long g, l, lo, hi, found, gap;
    if (scanf("%lld %lld %lld %lld", &g, &l, &lo, &hi) != 4) return 0;
    route_pairs(g, l, lo, hi, &found, &gap);
    printf("%lld %lld\n", found, gap);
    return 0;
}
