#include <stdio.h>

int main(void) {
    long long a, b, c;
    if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return 0;   /* a, b and c are already read (long long, because b * b can pass 2^31 - 1) */

    /* yahan likho: find the discriminant b*b - 4*a*c, then use an else-if ladder to print TWO, ONE or NONE */

    return 0;
}
