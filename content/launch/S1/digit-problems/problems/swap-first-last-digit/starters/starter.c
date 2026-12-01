#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the bill number is already read (64-bit, because the swapped number can pass 2^31 - 1) */

    /* yahan likho: count the digits k of n; make p = 10^(k-1); take first = n / p, last = n % 10 and the middle (n % p) / 10; print last * p + middle * 10 + first (a 1-digit n stays the same) */

    return 0;
}
