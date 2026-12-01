#include <stdio.h>

static int g[500][500];
static int sums[500];

/* sums[r] is the total of row r. Every row starts again from 0. */
void row_sums(int n, int m, int *sums) {
    for (int r = 0; r < n; r++) {
        int total = 0;
        for (int c = 0; c < m; c++) total += g[r][c];
        sums[r] = total;
    }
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
