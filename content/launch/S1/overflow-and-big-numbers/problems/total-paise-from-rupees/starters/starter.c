#include <stdio.h>

int main(void) {
    long long r;
    if (scanf("%lld", &r) != 1) return 0;   /* the amount in rupees is already read (long long: r itself can pass 2^31 - 1) */

    /* yahan likho: turn rupees into paise and print it with %lld */

    return 0;
}
