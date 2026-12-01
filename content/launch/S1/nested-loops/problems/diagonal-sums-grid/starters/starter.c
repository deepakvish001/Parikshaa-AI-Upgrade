#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the side of the courtyard is already read */

    /* yahan likho: loop i from 1 to n, and inside it j from 1 to n; if the tile (i, j) is on a rope (i == j or i + j == n + 1), add (i * j) % 10 to a total; print the total */

    return 0;
}
