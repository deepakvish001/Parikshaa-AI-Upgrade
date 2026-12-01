#include <stdio.h>

/* Return how many k in 1..n have gcd(k, n) == 1.
   Tip: find the distinct primes of n with a p * p <= m loop. */
long long count_coprime(long long n) {
    /* TODO: your code here */
    return 0;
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
