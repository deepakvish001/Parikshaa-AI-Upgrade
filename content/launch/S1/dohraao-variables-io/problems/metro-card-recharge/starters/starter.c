#include <stdio.h>

int main(void) {
    long long b;
    int k, r;
    if (scanf("%lld %d %d", &b, &k, &r) != 3) return 0;   /* the balance, the number of recharges and the amount per recharge are already read */

    /* yahan likho: print the new balance b + k * r (it can pass 2^31 - 1, so work it out in 64-bit) */

    return 0;
}
