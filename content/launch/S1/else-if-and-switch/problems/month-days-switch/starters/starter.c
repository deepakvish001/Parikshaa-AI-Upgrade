#include <stdio.h>

int main(void) {
    int m, y;
    if (scanf("%d %d", &m, &y) != 2) return 0;   /* the month and the year are already read */

    /* yahan likho: switch on m with grouped cases (31-day months, 30-day months, February with the leap rule); print the days */

    return 0;
}
