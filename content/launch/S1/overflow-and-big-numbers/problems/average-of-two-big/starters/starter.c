#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;   /* the 2 farm readings are already read (long long: a + b can pass 2^31 - 1) */

    /* yahan likho: find (a + b) / 2 rounded down and print it (use %lld) */

    return 0;
}
