#include <stdio.h>

int main(void) {
    int n, r, c;
    if (scanf("%d %d %d", &n, &r, &c) != 3) return 0;
    if (n == 1) {
        printf("0\n");
        return 0;
    }
    /* uses the last row and column of a chess board (8), not of this board (n) */
    int rows = 1 + (r > 1 ? 1 : 0) + (r < 8 ? 1 : 0);
    int cols = 1 + (c > 1 ? 1 : 0) + (c < 8 ? 1 : 0);
    printf("%d\n", rows * cols - 1);
    return 0;
}
