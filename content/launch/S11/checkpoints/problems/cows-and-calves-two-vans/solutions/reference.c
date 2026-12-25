#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* weights;
static int by_weight(const void* x, const void* y) {
    int p = weights[*(const int*)x], q = weights[*(const int*)y];
    return (p > q) - (p < q);
}
/* pair j is animals a[j] and b[j] (0-based). Returns the ways and writes the smallest difference. */
int split_ways(int n, const int* w, int m, const int* a, const int* b, int* smallest) {
    int* reach = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        reach[i] = w[i];
        order[i] = i;
    }
    for (int j = 0; j < m; j++) {
        if (w[b[j]] > reach[a[j]]) reach[a[j]] = w[b[j]];
        if (w[a[j]] > reach[b[j]]) reach[b[j]] = w[a[j]];
    }
    weights = w;
    qsort(order, n, sizeof(int), by_weight);
    int ways = 0, best = -1, top = 0;
    for (int k = 0; k + 1 < n; k++) {
        if (reach[order[k]] > top) top = reach[order[k]];
        if (w[order[k + 1]] > top) {
            ways++;
            int diff = abs(2 * (k + 1) - n);
            if (best < 0 || diff < best) best = diff;
        }
    }
    *smallest = best;
    free(reach);
    free(order);
    return ways;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int j = 0; j < m; j++) {
        scanf("%d %d", &a[j], &b[j]);
        a[j]--;
        b[j]--;
    }
    int smallest;
    int ways = split_ways(n, w, m, a, b, &smallest);
    printf("%d %d\n", ways, smallest);
    return 0;
}
