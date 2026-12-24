#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cost_type(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    return p[2] != q[2] ? p[2] - q[2] : p[3] - q[3];
}

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

/* roads[4*i .. 4*i+3] are u, v, c, t. Returns the total, or -1, and writes the private count. */
long long best_plan(int n, int m, int* roads, int* private_count) {
    qsort(roads, m, 4 * sizeof(int), by_cost_type);
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) parent[i] = i;
    long long total = 0;
    int groups = n;
    *private_count = 0;
    for (int i = 0; i < m; i++) {
        int* r = roads + 4 * i;
        int a = find_root(parent, r[0]), b = find_root(parent, r[1]);
        if (a != b) {
            parent[a] = b;
            total += r[2];
            *private_count += r[3];
            groups--;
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
    int private_count;
    long long total = best_plan(n, m, roads, &private_count);
    if (total < 0) printf("-1\n");
    else printf("%lld %d\n", total, private_count);
    free(roads);
    return 0;
}
