#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    long long *g = malloc(sizeof(long long) * (size_t)n * (size_t)m);   /* cell (i, j) is g[i * m + j], 0-based */
    for (long i = 0; i < (long)n * m; i++) scanf("%lld", &g[i]);
    long long ans = 0;
    /* TODO: count the blocks whose total profit is k */
    printf("%lld\n", ans);
    free(g);
    return 0;
}
