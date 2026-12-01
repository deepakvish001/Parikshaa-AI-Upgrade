#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* The grid is stored row by row: cell (i, j) is g[i * m + j]. */
    long long *g = malloc(sizeof(long long) * (size_t)n * m);
    long long *row = calloc(n, sizeof(long long));
    long long *col = calloc(m, sizeof(long long));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) scanf("%lld", &g[(long long)i * m + j]);
    /* Totals reach 2 * 10^14 in size: long long. 1 pass adds each cell to its row and column. */
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            row[i] += g[(long long)i * m + j];
            col[j] += g[(long long)i * m + j];
        }
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            if (row[i] == col[j]) count++;
    printf("%lld\n", count);
    free(g);
    free(row);
    free(col);
    return 0;
}
