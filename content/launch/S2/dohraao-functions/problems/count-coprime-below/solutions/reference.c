#include <stdio.h>

/* Start with all n numbers. For every distinct prime p of n, remove the
   multiples of p: result = result / p * (p - 1). Each prime is used once. */
long long count_coprime(long long n) {
    long long result = n;
    long long m = n;
    for (long long p = 2; p * p <= m; p++) {
        if (m % p == 0) {
            while (m % p == 0) m /= p;
            result = result / p * (p - 1);
        }
    }
    if (m > 1) {
        /* One prime bigger than the square root of what is left. */
        result = result / m * (m - 1);
    }
    return result;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", count_coprime(n));
    }
    return 0;
}
