#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the number of rows is already read (long long: n * (n + 1) can pass 2^31 - 1) */

    /* yahan likho: multiply n by (n + 1) first, then halve, then print the total (use %lld) */

    return 0;
}
