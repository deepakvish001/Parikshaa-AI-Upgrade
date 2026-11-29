#include <stdio.h>

/* 1 if n is prime, else 0. Checks divisors only while i * i <= n. */
int is_prime(long long n) {
    if (n < 2) return 0; /* 1 is not prime */
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

/* Both ends are included: the loop goes up to r itself. */
long long count_primes(long long l, long long r) {
    long long count = 0;
    for (long long k = l; k <= r; k++) {
        if (is_prime(k)) count++;
    }
    return count;
}

int main(void) {
    long long l, r;
    if (scanf("%lld %lld", &l, &r) != 2) return 0;
    printf("%lld\n", count_primes(l, r));
    return 0;
}
