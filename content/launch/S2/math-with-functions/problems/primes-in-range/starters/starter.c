#include <stdio.h>

/* Return 1 if n is prime, else 0. Remember: 1 is not prime. */
int is_prime(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return how many numbers from l to r (both included) are prime. Use is_prime. */
long long count_primes(long long l, long long r) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    long long l, r;
    if (scanf("%lld %lld", &l, &r) != 2) return 0;
    printf("%lld\n", count_primes(l, r));
    return 0;
}
