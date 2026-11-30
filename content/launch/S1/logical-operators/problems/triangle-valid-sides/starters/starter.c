#include <stdio.h>

int main(void) {
    long long a, b, c;
    if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return 0;   /* the 3 pole lengths are already read */

    /* yahan likho: print YES if a + b > c, a + c > b and b + c > a are all true, else print NO */

    return 0;
}
