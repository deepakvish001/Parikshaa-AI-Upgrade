#include <stdio.h>

#define LIM 31623

static char composite[LIM + 1];
static int primes[LIM];

int main(void) {
    /* Primes up to 31623 (31623^2 > 10^9) with a sieve. */
    int cnt = 0;
    for (int i = 2; i <= LIM; i++) {
        if (composite[i]) continue;
        primes[cnt++] = i;
        for (long long j = (long long)i * i; j <= LIM; j += i) composite[j] = 1;
    }
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        long long p = n; /* smallest prime factor of n */
        for (int k = 0; k < cnt; k++) {
            long long q = primes[k];
            if (q * q > n) break;
            if (n % q == 0) {
                p = q;
                break;
            }
        }
        long long a = n / p, b = n - a; /* a divides b, so the first common beat is b */
        printf("%lld %lld %lld\n", b, a, b);
    }
    return 0;
}
