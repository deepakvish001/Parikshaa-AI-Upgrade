#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int gap, u, v; } Gap;

static int by_gap(const void* p, const void* q) {
    int a = ((const Gap*)p)->gap, b = ((const Gap*)q)->gap;
    return (a > b) - (a < b);
}

static int root(int* parent, int v) {
    while (parent[v] != v) {
        parent[v] = parent[parent[v]];
        v = parent[v];
    }
    return v;
}

/* Kilns are 1..n, x[0] belongs to kiln 1. Track j joins a[j] and b[j]. */
long long extra_road(int n, int m, int s, const int* x, const int* a, const int* b) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* need = (int*)malloc((n + 1) * sizeof(int));
    Gap* spare = (Gap*)malloc((n + 1) * sizeof(Gap));
    for (int v = 0; v <= n; v++) parent[v] = v;
    for (int j = 0; j < m; j++) {
        degree[a[j]]++;
        degree[b[j]]++;
        parent[root(parent, a[j])] = root(parent, b[j]);
    }
    int count = 0, spares = 0, odd = 0;
    for (int v = 1; v <= n; v++)
        if (degree[v] > 0 || v == s) need[count++] = v;
    long long total = 0;
    for (int i = 0; i + 1 < count; i++) {
        int u = need[i], v = need[i + 1];
        odd += degree[u] % 2;
        int gap = x[v - 1] - x[u - 1];
        if (odd % 2) {
            total += gap;
            parent[root(parent, u)] = root(parent, v);
        } else {
            spare[spares].gap = gap;
            spare[spares].u = u;
            spare[spares].v = v;
            spares++;
        }
    }
    qsort(spare, spares, sizeof(Gap), by_gap);
    for (int i = 0; i < spares; i++) {
        if (root(parent, spare[i].u) != root(parent, spare[i].v)) {
            parent[root(parent, spare[i].u)] = root(parent, spare[i].v);
            total += 2LL * spare[i].gap;
        }
    }
    free(parent);
    free(degree);
    free(need);
    free(spare);
    return total;
}

int main(void) {
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &a[j], &b[j]);
    printf("%lld\n", extra_road(n, m, s, x, a, b));
    free(x);
    free(a);
    free(b);
    return 0;
}
