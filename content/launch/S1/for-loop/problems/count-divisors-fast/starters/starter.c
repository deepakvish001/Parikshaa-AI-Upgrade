#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the number of bulbs is already read */

    /* yahan likho: count the divisors of n; try i = 1, 2, 3, ... while i * i <= n, count i and n / i, but a square root only once; print the count */

    return 0;
}
