#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long *g = malloc(sizeof(long long) * (size_t)n * (size_t)m);   /* shelf r, slot c is g[r * m + c] */
    for (int i = 0; i < n * m; i++) scanf("%lld", &g[i]);
    while (q--) {
        long long x;
        scanf("%lld", &x);
        printf("0\n");   /* TODO: "shelf slot" (1-based) of x, or -1 */
    }
    free(g);
    return 0;
}
