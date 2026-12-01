#include <stdio.h>

/* 0 and 1 are not prime. Otherwise try divisors only while i * i <= n. */
int is_prime(long long n) {
    if (n < 2) return 0;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

/* Start AT n, not after it: if n is prime, n itself is the answer. */
long long next_prime(long long n) {
    long long candidate = n;
    while (!is_prime(candidate)) candidate++;
    return candidate;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", next_prime(n));
    }
    return 0;
}
