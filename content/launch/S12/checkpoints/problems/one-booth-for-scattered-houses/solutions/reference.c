#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns D and writes the number of best corners to ways. */
long long booth_spots(int n, const long long* x, const long long* y, long long* ways) {
    long long u_lo = 10000000000LL, u_hi = -10000000000LL, v_lo = 10000000000LL, v_hi = -10000000000LL;
    for (int i = 0; i < n; i++) {
        long long u = x[i] + y[i], v = x[i] - y[i];
        if (u < u_lo) u_lo = u;
        if (u > u_hi) u_hi = u;
        if (v < v_lo) v_lo = v;
        if (v > v_hi) v_hi = v;
    }
    long long wide = u_hi - u_lo > v_hi - v_lo ? u_hi - u_lo : v_hi - v_lo;
    long long d = (wide + 1) / 2;
    while (1) {
        long long a = u_hi - d, b = u_lo + d;
        long long p = v_hi - d, q = v_lo + d;
        long long even_u = (b >> 1) - ((a - 1) >> 1);
        long long even_v = (q >> 1) - ((p - 1) >> 1);
        *ways = even_u * even_v + (b - a + 1 - even_u) * (q - p + 1 - even_v);
        if (*ways > 0) return d;
        d++;
    }
}

static long long xs[30005], ys[30005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    long long ways;
    long long d = booth_spots(n, xs, ys, &ways);
    printf("%lld %lld\n", d, ways);
    return 0;
}
