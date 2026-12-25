#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int c, u, v;
} Link;

static int by_cost(const void* a, const void* b) {
    return ((const Link*)a)->c - ((const Link*)b)->c;
}

static int find_root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

long long cheapest_water(int n, const int* wells, int m, const int* pu, const int* pv, const int* pc) {
    Link* links = (Link*)malloc((n + m) * sizeof(Link));
    for (int i = 0; i < m; i++) links[i] = (Link){pc[i], pu[i], pv[i]};
    for (int i = 0; i < n; i++) links[m + i] = (Link){wells[i], 0, i + 1};
    qsort(links, n + m, sizeof(Link), by_cost);
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) parent[i] = i;
    long long total = 0;
    for (int i = 0; i < n + m; i++) {
        int a = find_root(parent, links[i].u), b = find_root(parent, links[i].v);
        if (a != b) {
            parent[a] = b;
            total += links[i].c;
        }
    }
    free(links);
    free(parent);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* wells = (int*)malloc(n * sizeof(int));
    int* pu = (int*)malloc((m + 1) * sizeof(int));
    int* pv = (int*)malloc((m + 1) * sizeof(int));
    int* pc = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &wells[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &pu[i], &pv[i], &pc[i]);
    printf("%lld\n", cheapest_water(n, wells, m, pu, pv, pc));
    free(wells);
    free(pu);
    free(pv);
    free(pc);
    return 0;
}
