#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The printed value is x / 10^d. Returns p and writes q. */
long long smallest_gear(long long x, int d, long long* q_out) {
    long long den = 2;
    for (int i = 0; i < d; i++) den *= 10;
    long long a = 2 * x - 1, b = den, c = 2 * x + 1, e = den;
    int low_closed = 1, depth = 0;
    long long wholes[200];
    long long first;
    while (1) {
        /* an upper end with denominator 0 means "no upper end" */
        first = low_closed ? (a + b - 1) / b : a / b + 1;
        int inside = e == 0 || (low_closed ? (__int128)first * e < c : (__int128)first * e <= c);
        if (inside) break;
        long long whole = first - 1;
        wholes[depth++] = whole;
        long long na = e, nb = c - whole * e, nc = b, ne = a - whole * b;
        a = na, b = nb, c = nc, e = ne;
        low_closed = !low_closed;
    }
    long long p = first, q = 1;
    for (int i = depth - 1; i >= 0; i--) {
        long long np = wholes[i] * p + q;
        q = p;
        p = np;
    }
    *q_out = q;
    return p;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x, q;
        int d;
        if (scanf("%lld %d", &x, &d) != 2) break;
        long long p = smallest_gear(x, d, &q);
        printf("%lld %lld\n", p, q);
    }
    return 0;
}
