#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* g[i * m + j] */
    for (int i = 0; i < n * m; i++) scanf("%d", &g[i]);
    /* TODO: turn every ring k steps clockwise */
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) printf(j + 1 < m ? "%d " : "%d\n", g[i * m + j]);
    free(g);
    return 0;
}
