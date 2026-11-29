#include <stdio.h>

int main(void) {
    long long a, b, c;
    if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return 0;   /* the 3 sides are already read (long long, because a + b can pass 2^31 - 1) */

    /* yahan likho: first check that the sides make a triangle, then use an else-if ladder to print INVALID, EQUILATERAL, ISOSCELES or SCALENE */

    return 0;
}
