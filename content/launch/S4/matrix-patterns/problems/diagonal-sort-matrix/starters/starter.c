#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* g[i * m + j] */
    for (long long p = 0; p < (long long)n * m; p++) scanf("%d", &g[p]);
    /* TODO: sort every slant (i - j fixed) in increasing order going down */
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) printf(j > 0 ? " %d" : "%d", g[(size_t)i * m + j]);
        printf("\n");
    }
    free(g);
    return 0;
}
