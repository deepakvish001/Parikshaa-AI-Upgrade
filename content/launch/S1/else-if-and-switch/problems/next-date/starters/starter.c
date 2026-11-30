#include <stdio.h>

int main(void) {
    int d, m, y;
    if (scanf("%d %d %d", &d, &m, &y) != 3) return 0;   /* day, month and year are already read */

    /* yahan likho: use a switch with grouped cases for the days in month m (leap rule for February),
       then move to the next day, rolling over the month and the year when needed; print it as "d m y" */

    return 0;
}
