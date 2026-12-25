#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds r rows of c colours, row by row: cell (i, j) is grid[i * c + j]. Return 1 or 0. */
int is_striped(int r, int c, const int* grid) {
    for (int i = 1; i < r; i++) {
        for (int j = 1; j < c; j++) {
            if (grid[i * c + j] != grid[(i - 1) * c + j - 1]) return 0;
        }
    }
    return 1;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int* grid = (int*)malloc(sizeof(int) * (size_t)r * c);
    for (int i = 0; i < r * c; i++) scanf("%d", &grid[i]);
    puts(is_striped(r, c, grid) ? "YES" : "NO");
    free(grid);
    return 0;
}
