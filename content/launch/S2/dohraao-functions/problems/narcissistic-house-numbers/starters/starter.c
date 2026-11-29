#include <stdio.h>

/* Return how many digits n has. n is at least 1. */
int count_digits(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return base raised to exp, with a loop. power(x, 0) is 1. */
long long power(long long base, int exp) {
    /* TODO: your code here */
    return 1;
}

/* Return the sum of every digit of n raised to count_digits(n).
   The sum can pass 2^31, so keep it in a long long. */
long long digit_power_sum(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%s\n", digit_power_sum(n) == n ? "YES" : "NO");
    }
    return 0;
}
