#include <stdio.h>

int main(void) {
    int x, y;
    if (scanf("%d %d", &x, &y) != 2) return 0;   /* the cone's position is already read */

    /* yahan likho: if x > 0, check y (quadrant 1 or 4); else check y (quadrant 2 or 3); print the quadrant */

    return 0;
}
