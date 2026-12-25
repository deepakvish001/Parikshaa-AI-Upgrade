#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest winning number of strikes for n, or 0. */
long long smallest_strike(long long k, long long m, long long n) {
    int two = 2 * m <= k;
    long long period = two ? k + m + 1 : m;
    long long r = n % period;
    if (r == 0 || (two && r == m)) return 0;
    long long best = 0;
    for (int i = 0; i < (two ? 2 : 1); i++) {
        long long t = i == 0 ? 0 : m;
        long long s = ((r - t) % period + period) % period;
        if (s >= 1 && s <= k && s != m && s <= n && (best == 0 || s < best)) best = s;
    }
    return best;
}

int main(void) {
    long long k, m, n;
    int q;
    if (scanf("%lld %lld %d", &k, &m, &q) != 3) return 0;
    while (q--) {
        scanf("%lld", &n);
        printf("%lld\n", smallest_strike(k, m, n));
    }
    return 0;
}
