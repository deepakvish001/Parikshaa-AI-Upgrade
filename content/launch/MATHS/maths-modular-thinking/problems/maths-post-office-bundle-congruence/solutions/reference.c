#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the count of x in lo..hi with a*x % m == b and writes the smallest one (or -1). */
long long solve_bundles(long long a, long long b, long long m, long long lo, long long hi, long long* smallest) {
    long long old_r = a % m, r = m, old_s = 1, s = 0;
    *smallest = -1;
    while (r) {
        long long q = old_r / r;
        long long next_r = old_r - q * r;
        old_r = r;
        r = next_r;
        long long next_s = old_s - q * s;
        old_s = s;
        s = next_s;
    }
    long long g = old_r;
    if (b % g != 0) return 0;
    long long step = m / g;
    long long x0 = (b / g) * (((old_s % step) + step) % step) % step;
    long long first = lo + ((x0 - lo) % step + step) % step;
    if (first > hi) return 0;
    *smallest = first;
    return (hi - first) / step + 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, m, lo, hi, first;
        if (scanf("%lld %lld %lld %lld %lld", &a, &b, &m, &lo, &hi) != 5) return 0;
        long long amount = solve_bundles(a, b, m, lo, hi, &first);
        printf("%lld %lld\n", amount, first);
    }
    return 0;
}
