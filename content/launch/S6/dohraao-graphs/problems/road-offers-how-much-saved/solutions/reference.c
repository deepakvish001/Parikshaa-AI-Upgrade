#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int u, v, c;
} Road;

static int by_cost(const void* a, const void* b) {
    return ((const Road*)a)->c - ((const Road*)b)->c;
}

void offer_savings(int n, int m, Road* quotes, int q, const Road* offers, int* savings) {
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* paid = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        up[i] = i;
        paid[i] = 1000000000;
        size[i] = 1;
    }
    qsort(quotes, m, sizeof(Road), by_cost);
    for (int i = 0; i < m; i++) {
        int u = quotes[i].u, v = quotes[i].v;
        while (up[u] != u) u = up[u];
        while (up[v] != v) v = up[v];
        if (u == v) continue;
        if (size[u] > size[v]) {
            int t = u;
            u = v;
            v = t;
        }
        up[u] = v;
        paid[u] = quotes[i].c;
        size[v] += size[u];
    }
    for (int i = 0; i < q; i++) {
        int u = offers[i].u, v = offers[i].v, dearest = 0;
        while (u != v) {
            if (paid[u] > paid[v]) {
                int t = u;
                u = v;
                v = t;
            }
            dearest = paid[u];
            u = up[u];
        }
        savings[i] = dearest > offers[i].c ? dearest - offers[i].c : 0;
    }
    free(up);
    free(paid);
    free(size);
}

int main(void) {
    static Road quotes[20000], offers[20000];
    static int savings[20000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &quotes[i].u, &quotes[i].v, &quotes[i].c);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &offers[i].u, &offers[i].v, &offers[i].c);
    offer_savings(n, m, quotes, q, offers, savings);
    for (int i = 0; i < q; i++) printf("%d\n", savings[i]);
    return 0;
}
