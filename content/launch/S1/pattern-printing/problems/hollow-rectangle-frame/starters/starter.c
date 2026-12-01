#include <stdio.h>

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;   /* the rows and the columns are already read */

    /* yahan likho: print r rows of c cells; a cell is * when it is on the border (first or last row, first or last column), else a space */

    return 0;
}
