#include <stdio.h>
#include <stdlib.h>

static long long min2(long long a, long long b) { return a < b ? a : b; }

int main(void) {
    long long n, m;
    int q;
    if (scanf("%lld %lld %d", &n, &m, &q) != 3) return 0;
    char *out = malloc((size_t)q * 24 + 1);
    size_t len = 0;
    while (q--) {
        long long r, c;
        scanf("%lld %lld", &r, &c);
        long long d = min2(min2(r - 1, c - 1), min2(n - r, m - c));   /* ring of (r, c) */
        long long before = 2 * d * (n + m) - 4 * d * d;   /* cells on rings 0..d-1 */
        long long h = n - 2 * d, w = m - 2 * d;
        long long rr = r - d, cc = c - d;
        long long off;
        if (rr == 1) off = cc - 1;
        else if (cc == w) off = (w - 1) + (rr - 1);
        else if (rr == h) off = (w - 1) + (h - 1) + (w - cc);
        else off = 2 * (w - 1) + (h - 1) + (h - rr);
        len += (size_t)sprintf(out + len, "%lld\n", before + off + 1);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
