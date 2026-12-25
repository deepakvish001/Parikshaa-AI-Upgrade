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

/* roads[4*i .. 4*i+3] are u, v, c, s. Return the smallest total, or -1. */
long long total_repair(int n, int m, int* roads) {
    qsort(roads, m, 4 * sizeof(int), by_cost);
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) parent[i] = i;
    long long total = 0;
    int groups = n;
    for (int pass = 1; pass >= 0; pass--) {
        for (int i = 0; i < m; i++) {
            int* r = roads + 4 * i;
            if (r[3] != pass) continue;
            int a = find_root(parent, r[0]), b = find_root(parent, r[1]);
            if (pass || a != b) total += r[2];
            if (a != b) {
                parent[a] = b;
                groups--;
            }
        }
    }
    free(parent);
    return groups == 1 ? total : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* roads = (int*)malloc((4 * m + 1) * sizeof(int));
    for (int i = 0; i < 4 * m; i++) scanf("%d", &roads[i]);
    printf("%lld\n", total_repair(n, m, roads));
    free(roads);
    return 0;
}
