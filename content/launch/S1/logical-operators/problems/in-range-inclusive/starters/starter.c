#include <stdio.h>

int main(void) {
    int x, lo, hi;
    if (scanf("%d %d %d", &x, &lo, &hi) != 3) return 0;   /* the reading and the 2 ends of the band are already read */

    /* yahan likho: if lo <= x and x <= hi (2 comparisons joined by &&), print INSIDE; else print OUTSIDE */

    return 0;
}
