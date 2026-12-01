#include <stdio.h>

static int g[200000];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* The grid is stored row by row: cell (i, j) is g[i * m + j]. */
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    /* Staircase from the bottom-left corner. Rows fall to the right, columns fall downwards. */
    int i = n - 1, j = 0, count = 0;
    while (i >= 0 && j < m) {
        if (g[i * m + j] < 0) {
            count += m - j; /* this cell and everything to its right are negative */
            i--;
        } else {
            j++; /* nothing above this cell in column j is negative */
        }
    }
    printf("%d\n", count);
    return 0;
}
