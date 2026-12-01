#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;   /* the 2 numbers are already read (long long: the product can reach 10^18) */

    /* yahan likho: multiply a and b, then print the product (use %lld) */

    return 0;
}
