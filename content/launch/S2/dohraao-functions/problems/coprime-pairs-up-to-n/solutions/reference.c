#include <stdio.h>

/* How many i in 1..n have gcd(i, n) == 1: result / p * (p - 1) for every distinct prime p. */
long long count_coprime(long long n) {
    long long result = n;
    long long m = n;
    for (long long p = 2; p * p <= m; p++) {
        if (m % p == 0) {
            while (m % p == 0) m /= p;
            result = result / p * (p - 1);
        }
    }
    if (m > 1) result = result / m * (m - 1);
    return result;
}

/* Fix the bigger number j. Its partners are the i < j with gcd(i, j) == 1,
   and for j >= 2 that is exactly count_coprime(j). j = 1 has no smaller partner. */
long long count_pairs(long long n) {
    long long total = 0;
    for (long long j = 2; j <= n; j++) {
        total += count_coprime(j);
    }
    return total;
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
