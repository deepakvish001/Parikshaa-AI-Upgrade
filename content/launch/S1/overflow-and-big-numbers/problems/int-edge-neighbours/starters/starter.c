#include <stdio.h>

int main(void) {
    long long x;
    if (scanf("%lld", &x) != 1) return 0;   /* the number on the board is already read (long long: x - 1 and x + 1 can pass the int range) */

    /* yahan likho: print x - 1 and x + 1 on one line, with one space between (use %lld) */

    return 0;
}
