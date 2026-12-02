#include <math.h>
#include <stdio.h>

/* The largest s with s * s <= n, exact for n up to 10^12. */
static long long isqrt_ll(long long n) {
    long long s = (long long)sqrtl((long double)n);
    while (s > 0 && s * s > n) s--;
    while ((s + 1) * (s + 1) <= n) s++;
    return s;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n;
        scanf("%lld", &n);
        /* pairs (k, m) with k * m <= n: 2 * (n/1 + ... + n/s) - s * s */
        long long s = isqrt_ll(n);
        long long half = 0;
        for (long long k = 1; k <= s; k++) half += n / k;
        printf("%lld\n", 2 * half - s * s);
    }
    return 0;
}
