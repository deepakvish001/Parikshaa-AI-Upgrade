#include <stdio.h>

int main(void) {
    long long n, A, C, x, lo, hi;
    if (scanf("%lld %lld %lld %lld %lld %lld", &n, &A, &C, &x, &lo, &hi) != 6) return 0;
    const long long M = 2147483647LL; /* 2^31 - 1 */
    long long width = hi - lo + 1;
    long long mn = hi, mx = lo, s = 0;
    for (long long i = 1; i <= n; i++) {
        x = (A * x + C) % M; /* A * x < 2^62 */
        long long v = lo + x % width;
        if (v < mn) mn = v;
        if (v > mx) mx = v;
        s += v;
    }
    printf("%lld %lld %lld\n", mn, mx, s);
    return 0;
}
