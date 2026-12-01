#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the number of rows is already read */

    /* yahan likho: for each row i (1 to n), print n - i spaces, then the digits 1, 2, ..., i, then i - 1, ..., 1, with no spaces between them */

    return 0;
}
