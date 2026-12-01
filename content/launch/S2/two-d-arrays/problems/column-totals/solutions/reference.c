#include <stdio.h>

static int g[500][500];
static int totals[500];

/* totals[c] is the total of column c: fix the column, walk down the rows. */
void column_totals(int n, int m, int *totals) {
    for (int c = 0; c < m; c++) {
        totals[c] = 0;
        for (int r = 0; r < n; r++) totals[c] += g[r][c];
    }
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
