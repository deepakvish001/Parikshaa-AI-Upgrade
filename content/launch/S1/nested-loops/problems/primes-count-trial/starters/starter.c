#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the last house number is already read */

    /* yahan likho: for every x from 2 to n, set a flag to true, try d = 2, 3, ... while d * d <= x and break at the first divisor; add 1 to a counter when the flag is still true; print the counter */

    return 0;
}
