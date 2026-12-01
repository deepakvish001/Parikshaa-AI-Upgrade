#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m); /* cell (i, j) is g[i * m + j] */
    for (long long t = 0; t < (long long)n * m; t++) scanf("%d", &g[t]);
    /* Diagonal d holds the cells with i + j = d, for d = 0 .. n + m - 2. */
    for (int d = 0; d <= n + m - 2; d++) {
        int first = 1;
        if (d % 2 == 0) {
            /* Up-right: start at the lowest cell of the diagonal. */
            int i = d < n - 1 ? d : n - 1;
            int j = d - i;
            for (; i >= 0 && j < m; i--, j++) {
                printf(first ? "%d" : " %d", g[i * m + j]);
                first = 0;
            }
        } else {
            /* Down-left: start at the rightmost cell of the diagonal. */
            int j = d < m - 1 ? d : m - 1;
            int i = d - j;
            for (; i < n && j >= 0; i++, j--) {
                printf(first ? "%d" : " %d", g[i * m + j]);
                first = 0;
            }
        }
        printf("\n");
    }
    free(g);
    return 0;
}
