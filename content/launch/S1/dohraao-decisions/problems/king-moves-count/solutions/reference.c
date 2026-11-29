#include <stdio.h>

int main(void) {
    int n, r, c;
    if (scanf("%d %d %d", &n, &r, &c) != 3) return 0;
    int rows = 1 + (r > 1 ? 1 : 0) + (r < n ? 1 : 0);   /* rows the king can reach: r-1, r, r+1 that exist */
    int cols = 1 + (c > 1 ? 1 : 0) + (c < n ? 1 : 0);
    printf("%d\n", rows * cols - 1);                    /* the block of squares, minus the king's own */
    return 0;
}
