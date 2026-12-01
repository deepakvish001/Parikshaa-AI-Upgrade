#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    /* the chart in 1 block: cell (i, j) is g[i * m + j] */
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        int x;
        scanf("%d", &x);
        /* staircase from the bottom-left: j only moves right while we go up */
        int j = 0, c = 0;
        for (int i = n - 1; i >= 0; i--) {
            const int *row = g + (size_t)i * m;
            while (j < m && row[j] <= x) j++;
            c += j;
        }
        len += (size_t)sprintf(out + len, "%d\n", c);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(g);
    return 0;
}
