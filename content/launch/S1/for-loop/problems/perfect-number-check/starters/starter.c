#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the number to check is already read */

    /* yahan likho: add up the divisors of n with a loop while i * i <= n (add i and n / i, a square root only once), take n itself out, and print PERFECT if the sum equals n, else NOT PERFECT */

    return 0;
}
