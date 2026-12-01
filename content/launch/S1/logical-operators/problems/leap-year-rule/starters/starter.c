#include <stdio.h>

int main(void) {
    int y;
    if (scanf("%d", &y) != 1) return 0;   /* the year is already read */

    /* yahan likho: if (y % 4 == 0 && y % 100 != 0) || y % 400 == 0, print LEAP; else print NOT LEAP */

    return 0;
}
