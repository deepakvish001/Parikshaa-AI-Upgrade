#include <stdio.h>

/* Return the sum of the digits of n. n can be up to 10^18. */
int digit_sum(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return 1 if x is prime, else 0. Remember: 0 and 1 are not prime. */
int is_prime(int x) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        int s = digit_sum(n);
        printf("%s\n", is_prime(s) ? "LUCKY" : "PLAIN");
    }
    return 0;
}
