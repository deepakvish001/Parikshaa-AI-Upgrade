#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Arrays use places 1..n. Returns the largest total of a route. */
int best_route(int n, const int* val, const int* lc, const int* rc) {
    int* down = (int*)calloc((size_t)n + 1, sizeof(int));
    int best = val[1];
    for (int v = n; v >= 1; v--) {
        int a = down[lc[v]] > 0 ? down[lc[v]] : 0;
        int b = down[rc[v]] > 0 ? down[rc[v]] : 0;
        down[v] = val[v] + (a > b ? a : b);
        if (val[v] + a + b > best) best = val[v] + a + b;
    }
    free(down);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc((size_t)n + 1, sizeof(int));
    int* lc = (int*)calloc((size_t)n + 1, sizeof(int));
    int* rc = (int*)calloc((size_t)n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        if (scanf("%d %d %d", &val[i], &lc[i], &rc[i]) != 3) return 0;
    }
    printf("%d\n", best_route(n, val, lc, rc));
    return 0;
}
