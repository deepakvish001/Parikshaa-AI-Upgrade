#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the number for the controller is already read (64-bit: it can be 10^18) */

    /* yahan likho: find the biggest power p of 16 with p <= n; then each round print the digit n / p (10 to 15 as A to F), keep n % p and move p one place right (p / 16); end the line */

    return 0;
}
