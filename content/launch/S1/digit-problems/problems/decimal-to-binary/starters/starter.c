#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the lamp number is already read (64-bit: it can be 10^18) */

    /* yahan likho: find the biggest power p of 2 with p <= n (start p = 1, double while p <= n / 2); then while p > 0, print n / p, set n = n % p and p = p / 2; end the line */

    return 0;
}
