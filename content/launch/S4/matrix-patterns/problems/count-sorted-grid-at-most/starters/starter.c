#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* cell (i, j) is g[i * m + j] */
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    while (q--) {
        int x;
        scanf("%d", &x);
        int c = 0;   /* TODO: count the cells of g that are <= x */
        printf("%d\n", c);
    }
    free(g);
    return 0;
}
