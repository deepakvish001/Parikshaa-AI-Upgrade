#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* the grid in 1 block: stall (i, j) is g[i * m + j] */
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    int *rowMin = malloc(sizeof(int) * (size_t)n);
    int *colMax = malloc(sizeof(int) * (size_t)m);
    for (int i = 0; i < n; i++) rowMin[i] = g[(size_t)i * m];
    for (int j = 0; j < m; j++) colMax[j] = g[j];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            int v = g[(size_t)i * m + j];
            if (v < rowMin[i]) rowMin[i] = v;
            if (v > colMax[j]) colMax[j] = v;
        }
    int found = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            int v = g[(size_t)i * m + j];
            if (v == rowMin[i] && v == colMax[j]) {
                printf("%d %d\n", i + 1, j + 1);
                found = 1;
            }
        }
    if (!found) printf("NONE\n");
    free(g);
    free(rowMin);
    free(colMax);
    return 0;
}
