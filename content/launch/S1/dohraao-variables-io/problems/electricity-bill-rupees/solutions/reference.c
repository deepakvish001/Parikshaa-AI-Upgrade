#include <stdio.h>

int main(void) {
    long long p, c, q;
    if (scanf("%lld %lld %lld", &p, &c, &q) != 3) return 0;
    long long t = (c - p) * q;                  /* total paise: up to 2 * 10^15, so 64-bit */
    printf("%lld.%02lld\n", t / 100, t % 100);  /* the paise always with 2 digits */
    return 0;
}
