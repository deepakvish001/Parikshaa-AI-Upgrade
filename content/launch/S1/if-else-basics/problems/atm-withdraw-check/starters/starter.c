#include <stdio.h>

int main(void) {
    long long b, w;
    if (scanf("%lld %lld", &b, &w) != 2) return 0;   /* the balance and the amount (in paise) are already read (long long: they can be 10^12) */

    /* yahan likho: if w is at most b, print the new balance b - w; else print INSUFFICIENT (use %lld) */

    return 0;
}
