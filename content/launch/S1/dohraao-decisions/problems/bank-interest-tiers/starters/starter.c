#include <stdio.h>

int main(void) {
    long long p;
    if (scanf("%lld", &p) != 1) return 0;   /* the deposit amount is already read (it can be up to 10^12, so it is long long) */

    /* yahan likho: pick the rate (3, 4 or 5) from the band of p, then print p * rate / 100 rounded down */

    return 0;
}
