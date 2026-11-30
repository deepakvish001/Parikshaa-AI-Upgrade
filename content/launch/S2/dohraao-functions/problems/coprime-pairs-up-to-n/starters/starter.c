#include <stdio.h>

/* Return how many i in 1..n have gcd(i, n) == 1. */
long long count_coprime(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return how many pairs i < j <= n have gcd(i, j) == 1.
   Tip: fix the bigger number j and use count_coprime. */
long long count_pairs(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", count_pairs(n));
    }
    return 0;
}
