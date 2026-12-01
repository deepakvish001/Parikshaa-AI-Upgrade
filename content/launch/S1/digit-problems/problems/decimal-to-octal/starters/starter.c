#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the fish count is already read (64-bit: it can be 10^18) */

    /* yahan likho: find the biggest power p of 8 with p <= n (start p = 1, multiply by 8 while p <= n / 8); then while p > 0, print n / p, set n = n % p and p = p / 8; end the line */

    return 0;
}
