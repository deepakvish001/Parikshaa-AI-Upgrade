#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the board side is already read (long long: n * (n + 1) * (2n + 1) can reach 2 * 10^18) */

    /* yahan likho: print n * (n + 1) * (2n + 1) / 6, dividing only at the end (use %lld) */

    return 0;
}
