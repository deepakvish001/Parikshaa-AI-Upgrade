#include <stdio.h>

/* 0 and 1 are not prime. Otherwise try divisors only while i * i <= n. */
int is_prime(long long n) {
    if (n < 2) return 0;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

/* Exactly 3 divisors means p * p for a prime p: count primes p with p * p <= n. */
long long count_three_divisors(long long n) {
    long long count = 0;
    for (long long p = 2; p * p <= n; p++) {
        if (is_prime(p)) count++;
    }
    return count;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", count_three_divisors(n));
    }
    return 0;
}
