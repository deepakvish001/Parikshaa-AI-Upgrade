#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void flat(char* g, int m, int row, int left, int width) {
    for (int c = left; c < left + width; c++) g[(long)row * m + c] = '-';
}

static void standing(char* g, int m, int col, int top, int height) {
    for (int row = top; row < top + height; row++) g[(long)row * m + col] = '|';
}

/* grid holds n*m dots, row after row. Fill it with the drawing. */
void lay_planks(int n, int m, int k, char* grid) {
    int r = n % k, s = m % k;
    if (n < k) {
        for (int row = 0; row < n; row++) flat(grid, m, row, 0, m - s);
    } else if (m < k) {
        for (int col = 0; col < m; col++) standing(grid, m, col, 0, n - r);
    } else if (r == 0 || s == 0 || r + s <= k) {
        for (int col = 0; col < m; col++) standing(grid, m, col, 0, n - r);
        for (int row = n - r; row < n; row++) flat(grid, m, row, 0, m - s);
    } else {
        for (int i = 0; i < r; i++) {
            flat(grid, m, i, 0, k);
            flat(grid, m, k + i, s, k);
        }
        for (int j = 0; j < s; j++) {
            standing(grid, m, k + j, 0, k);
            standing(grid, m, j, r, k);
        }
        for (int col = 0; col < m; col++) standing(grid, m, col, k + r, n - k - r);
        for (int row = 0; row < k + r; row++) flat(grid, m, row, k + s, m - k - s);
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m, k;
        if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
        char* grid = (char*)malloc((size_t)n * m);
        memset(grid, '.', (size_t)n * m);
        lay_planks(n, m, k, grid);
        for (int row = 0; row < n; row++) {
            fwrite(grid + (long)row * m, 1, m, stdout);
            putchar('\n');
        }
        free(grid);
    }
    return 0;
}
