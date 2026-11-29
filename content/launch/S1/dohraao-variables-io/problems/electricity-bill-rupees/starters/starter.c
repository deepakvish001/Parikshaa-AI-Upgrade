#include <stdio.h>

int main(void) {
    long long p, c, q;
    if (scanf("%lld %lld %lld", &p, &c, &q) != 3) return 0;   /* the 2 meter readings and the rate in paise are already read (long long: they can pass 2^31 - 1) */

    /* yahan likho: find the total paise and print the bill as rupees, a dot and exactly 2 digits of paise (print long long with %lld) */

    return 0;
}
