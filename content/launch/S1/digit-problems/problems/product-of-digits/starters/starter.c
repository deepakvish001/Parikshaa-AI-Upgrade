#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the ticket number is already read (64-bit: it can be 10^18) */

    /* yahan likho: multiply all the digits of n with a while loop (n % 10 gives a digit, n / 10 drops it); keep the product in a long long; print it with %lld */

    return 0;
}
