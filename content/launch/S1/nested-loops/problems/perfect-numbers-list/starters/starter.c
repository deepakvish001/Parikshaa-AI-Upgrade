#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the biggest number to check is already read */

    /* yahan likho: for every x from 2 to n, start total at 1 and, for d = 2, 3, ... while d * d <= x, add d and x / d when d divides x (only once when d == x / d); print x when total == x, with a space between numbers; print NONE if none was found */

    return 0;
}
