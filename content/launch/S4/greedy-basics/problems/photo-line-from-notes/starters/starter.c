#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *h = malloc(sizeof(int) * (size_t)n), *k = malloc(sizeof(int) * (size_t)n);
    for (int p = 0; p < n; p++) scanf("%d %d", &h[p], &k[p]);
    int *line = malloc(sizeof(int) * (size_t)n), len = 0;
    /* TODO: fill line with the ids (1-based), front to back, and set len */
    for (int j = 0; j < len; j++) printf(j ? " %d" : "%d", line[j]);
    printf("\n");
    free(h); free(k); free(line);
    return 0;
}
