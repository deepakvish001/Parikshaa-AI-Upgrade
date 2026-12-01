#include <stdio.h>
#include <stdlib.h>

static long long xs[200];
static char composite[1000001];
static int primes[80000];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    long long mx = 1;
    for (int i = 0; i < q; i++) {
        scanf("%lld", &xs[i]);
        if (xs[i] > mx) mx = xs[i];
    }
    /* Sieve of Eratosthenes up to the square root of the largest x (at most 10^6). */
    long long lim = 2;
    while ((lim + 1) * (lim + 1) <= mx) lim++;
    int cnt = 0;
    for (long long i = 2; i <= lim; i++) {
        if (composite[i]) continue;
        primes[cnt++] = (int)i;
        for (long long j = i * i; j <= lim; j += i) composite[j] = 1;
    }
    for (int t = 0; t < q; t++) {
        long long x = xs[t], orig = xs[t];
        long long ps[16];
        int es[16], m = 0;
        long long d = 1;
        for (int k = 0; k < cnt; k++) {
            long long p = primes[k];
            if (p * p > orig) break;
            if (x % p != 0) continue;
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            ps[m] = p;
            es[m++] = e;
            d *= e + 1;
        }
        if (x > 1) { /* the leftover is 1 prime above sqrt(x) */
            ps[m] = x;
            es[m++] = 1;
            d *= 2;
        }
        printf("%lld", d);
        for (int i = 0; i < m; i++) printf(" %lld^%d", ps[i], es[i]);
        printf("\n");
    }
    return 0;
}
