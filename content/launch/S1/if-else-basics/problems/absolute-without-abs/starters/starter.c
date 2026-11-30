#include <stdio.h>

int main(void) {
    long long x;
    if (scanf("%lld", &x) != 1) return 0;   /* the offset reading is already read (long long: -x can be 2147483648) */

    /* yahan likho: if x is negative, change its sign with an if; then print x with %lld (do not use abs) */

    return 0;
}
