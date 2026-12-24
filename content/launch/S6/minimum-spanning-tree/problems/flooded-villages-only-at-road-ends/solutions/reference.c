#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cost(const void* a, const void* b) {
    return ((const int*)a)[2] - ((const int*)b)[2];
}

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

/* flooded[i] for i = 1..n is 0 or 1; roads[3*i..] are u, v, c. Return the cost, or -1. */
long long flood_plan(int n, int m, const int* flooded, int* roads) {
    if (n == 1) return 0;
    qsort(roads, m, 3 * sizeof(int), by_cost);
    int dry = n;
    for (int i = 1; i <= n; i++) dry -= flooded[i];
    if (dry == 0) return n == 2 && m > 0 ? roads[2] : -1;
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* hang = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) parent[i] = i;
    long long total = 0;
    int groups = dry;
    for (int i = 0; i < m; i++) {
        int u = roads[3 * i], v = roads[3 * i + 1], c = roads[3 * i + 2];
        if (flooded[u] != flooded[v]) {
            int wet = flooded[u] ? u : v;
            if (!hang[wet]) hang[wet] = c;
        } else if (!flooded[u]) {
            int a = find_root(parent, u), b = find_root(parent, v);
            if (a != b) {
                parent[a] = b;
                total += c;
                groups--;
            }
        }
    }
    int possible = groups == 1;
    for (int i = 1; i <= n && possible; i++) {
        if (!flooded[i]) continue;
        if (!hang[i]) possible = 0;
        total += hang[i];
    }
    free(parent);
    free(hang);
    return possible ? total : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* flooded = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &flooded[i]);
    int* roads = (int*)malloc((3 * m + 1) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &roads[i]);
    printf("%lld\n", flood_plan(n, m, flooded, roads));
    free(flooded);
    free(roads);
    return 0;
}
