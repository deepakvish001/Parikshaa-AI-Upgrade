#include <stdio.h>

static int g[500][500];
static int sums[500];

/* Fill sums: box r gets the total of row r of the grid g (n rows, m columns). */
void row_sums(int n, int m, int *sums) {
    /* TODO: your code here */
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    row_sums(n, m, sums);
    for (int r = 0; r < n; r++) printf("%d\n", sums[r]);
    return 0;
}
