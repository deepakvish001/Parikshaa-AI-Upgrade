#include <stdio.h>
#include <stdlib.h>

/* Binary search the side x in [1, n] for every question. The middle is lo + (hi - lo + 1) / 2, so
   lo + hi is never formed, and x^e <= n is tested as x <= n, x <= n / x or x <= n / x / x, so no product
   is formed: every value stays inside long long, even for n = 9223372036854775807. */
static long long side(long long n, int e) {
    long long lo = 1, hi = n;
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;
        int fits = mid <= (e == 1 ? n : e == 2 ? n / mid : n / mid / mid);
        if (fits) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 22 + 16);
    size_t len = 0;
    for (int i = 0; i < q; i++) {
        long long n;
        int e;
        if (scanf("%lld %d", &n, &e) != 2) return 0;
        len += (size_t)sprintf(out + len, "%lld\n", side(n, e));
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
