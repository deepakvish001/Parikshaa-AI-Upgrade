#include <stdio.h>

/* Return 1 if n is prime, else 0. Remember: 0 and 1 are not prime. */
int is_prime(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return how many numbers from 1 to n have exactly 3 divisors. */
long long count_three_divisors(long long n) {
    /* TODO: your code here */
    return 0;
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
