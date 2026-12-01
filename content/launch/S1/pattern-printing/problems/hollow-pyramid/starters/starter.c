#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the height of the outline is already read */

    /* yahan likho: for each row i (1 to n), print n - i spaces, then 2i - 1 places: a star at the first and the last place (every place in row n), a space in between */

    return 0;
}
