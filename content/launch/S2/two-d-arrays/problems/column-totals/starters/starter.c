#include <stdio.h>

static int g[500][500];
static int totals[500];

/* Fill totals: box c gets the total of column c of the grid g (n rows, m columns). */
void column_totals(int n, int m, int *totals) {
    /* TODO: your code here */
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    column_totals(n, m, totals);
    for (int c = 0; c < m; c++) {
        if (c > 0) putchar(' ');
        printf("%d", totals[c]);
    }
    putchar('\n');
    return 0;
}
