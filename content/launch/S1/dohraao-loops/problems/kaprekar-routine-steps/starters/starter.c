#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* n is already read */

    /* yahan likho: until n is 6174, build big (the 4 digits from 9 down to 0) and small (from 0 up to 9),
       keeping leading zeros, set n = big - small and count the steps; then print the count */

    return 0;
}
