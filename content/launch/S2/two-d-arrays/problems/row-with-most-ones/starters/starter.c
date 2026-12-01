#include <stdio.h>

static int g[300000];

/* The grid has n rows and m columns; cell (i, c) is g[i * m + c]. Every row is some 0s
   followed by some 1s. Return the row number (counting from 1) with the most 1s; on a tie
   the first such row; -1 if the grid has no 1 at all. */
int row_with_most_ones(int n, int m) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m;
        scanf("%d %d", &n, &m);
        for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
        printf("%d\n", row_with_most_ones(n, m));
    }
    return 0;
}
