#include <stdio.h>

int main(void) {
    int r;
    if (scanf("%d", &r) != 1) return 0;   /* the radius of the wall is already read */

    /* yahan likho: loop x from -r to r, and inside it y from -r to r; count the point when x * x + y * y <= r * r; print the count */

    return 0;
}
