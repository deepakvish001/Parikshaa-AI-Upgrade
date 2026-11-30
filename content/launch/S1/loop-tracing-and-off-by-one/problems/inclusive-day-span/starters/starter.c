#include <stdio.h>

int main(void) {
    int d1, d2;
    if (scanf("%d %d", &d1, &d2) != 2) return 0;   /* the first and the last day of the leave are already read */

    /* yahan likho: count the days from d1 to d2 with a loop, both ends included
       (if d2 < d1, go up to 365 and then on from day 1); print the count */

    return 0;
}
