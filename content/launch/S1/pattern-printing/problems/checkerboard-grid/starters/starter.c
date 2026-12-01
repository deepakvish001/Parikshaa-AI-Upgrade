#include <stdio.h>

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;   /* the number of tile rows and the tiles in each row are already read */

    /* yahan likho: for each row i (1 to r), print c characters with no spaces: '#' when (i + j) is even, '.' when it is odd */

    return 0;
}
