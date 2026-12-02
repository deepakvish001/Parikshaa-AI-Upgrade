#include <stdio.h>
#include <stdlib.h>

#define LIMIT 1000000   /* m <= 10^12, so every prime we must try is at most 10^6 */

/* how many factors p are in n! = n / p + n / p^2 + ..., without ever forming p^i */
static long long powerInFactorial(long long n, long long p) {
    long long count = 0;
    while (n > 0) {
        n /= p;
        count += n;
    }
    return count;
}

/* m has p exactly e times: n! holds powerInFactorial(n, p) / e copies of that part of m */
static void use_factor(long long *best, long long n, long long p, int e) {
    long long cnt = powerInFactorial(n, p) / e;
    if (*best == -1 || cnt < *best) *best = cnt;
}

int main(void) {
    char *composite = calloc(LIMIT + 1, 1);
    int *primes = malloc(sizeof(int) * 80000);
    int pc = 0;
    for (int i = 2; i <= LIMIT; i++) {
        if (composite[i]) continue;
        primes[pc++] = i;
        for (long long j = (long long)i * i; j <= LIMIT; j += i) composite[j] = 1;
    }
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n, m;
        scanf("%lld %lld", &n, &m);
        long long x = m, best = -1;
        for (int k = 0; k < pc && (long long)primes[k] * primes[k] <= x; k++) {
            long long p = primes[k];
            if (x % p != 0) continue;
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            use_factor(&best, n, p, e);
        }
        if (x > 1) use_factor(&best, n, x, 1);   /* the leftover is 1 prime */
        printf("%lld\n", best);
    }
    free(composite);
    free(primes);
    return 0;
}
