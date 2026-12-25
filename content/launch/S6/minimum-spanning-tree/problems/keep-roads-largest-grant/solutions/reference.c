#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_grant(const void* a, const void* b) {
    return ((const int*)b)[2] - ((const int*)a)[2];
}

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

/* roads[3*i], roads[3*i+1], roads[3*i+2] are u, v, g. Return the largest total grant. */
long long best_grant(int n, int m, int* roads) {
    qsort(roads, m, 3 * sizeof(int), by_grant);
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) parent[i] = i;
    long long total = 0;
    for (int i = 0; i < m; i++) {
        int a = find_root(parent, roads[3 * i]), b = find_root(parent, roads[3 * i + 1]);
        if (a != b) {
            parent[a] = b;
            total += roads[3 * i + 2];
        }
    }
    free(parent);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* roads = (int*)malloc((3 * m + 1) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &roads[i]);
    printf("%lld\n", best_grant(n, m, roads));
    free(roads);
    return 0;
}
