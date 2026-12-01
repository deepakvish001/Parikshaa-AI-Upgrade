#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* stall (i, j) is g[i * m + j] */
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    int found = 0;
    /* TODO: print "row column" (1-based) for every fair stall, in row-major order */
    if (!found) printf("NONE\n");
    free(g);
    return 0;
}
