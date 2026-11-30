#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;   /* the 2 class totals are already read (long long: the sum can pass 2^31 - 1) */

    /* yahan likho: add a and b, then print Total: and the sum (use %lld) */

    return 0;
}
