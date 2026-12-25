#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* p, int x) {
    while (p[x] != x) x = p[x] = p[p[x]];
    return x;
}

/* Sari i has border colours u[i], v[i] and fabric f[i]. Write the ring (1-based) and return 1, or return 0. */
int border_ring(int n, int m, const int* u, const int* v, const int* f, int* order) {
    static int first_fabric[40001], next_sari[40001], begin[40003], fill[40003], ends[80002], parent[40001], mate[80002];
    for (int i = 0; i <= 40000; i++) first_fabric[i] = -1;
    for (int e = m - 1; e >= 0; e--) {
        next_sari[e] = first_fabric[f[e]];
        first_fabric[f[e]] = e;
        parent[e] = e;
        begin[u[e] + 1]++;
        begin[v[e] + 1]++;
    }
    for (int x = 1; x <= n + 1; x++) begin[x] += begin[x - 1];
    for (int x = 0; x <= n + 1; x++) fill[x] = begin[x];
    for (int q = 1; q <= 40000; q++)
        for (int e = first_fabric[q]; e >= 0; e = next_sari[e]) {
            ends[fill[u[e]]++] = 2 * e;
            ends[fill[v[e]]++] = 2 * e + 1;
        }
    for (int x = 1; x <= n; x++) {
        int size = begin[x + 1] - begin[x];
        if (size % 2) return 0;
        int* row = ends + begin[x];
        for (int k = 0; k < size / 2; k++) {
            int a = row[k], b = row[k + size / 2];
            if (f[a >> 1] == f[b >> 1]) return 0;
            mate[a] = b;
            mate[b] = a;
            parent[root(parent, a >> 1)] = root(parent, b >> 1);
        }
    }
    for (int x = 1; x <= n; x++) {
        if (begin[x + 1] == begin[x]) continue;
        int a = ends[begin[x]];
        for (int i = begin[x]; i < begin[x + 1]; i++) {
            int c = ends[i];
            if (root(parent, a >> 1) == root(parent, c >> 1)) continue;
            int b = mate[a], d = mate[c];
            int p = d, q = c;
            if (f[a >> 1] != f[c >> 1] && f[b >> 1] != f[d >> 1]) {
                p = c;
                q = d;
            }
            mate[a] = p;
            mate[p] = a;
            mate[b] = q;
            mate[q] = b;
            parent[root(parent, a >> 1)] = root(parent, c >> 1);
        }
    }
    for (int e = 0; e < m; e++)
        if (root(parent, e) != root(parent, 0)) return 0;
    int end = 0;
    for (int i = 0; i < m; i++) {
        order[i] = (end >> 1) + 1;
        end = mate[end ^ 1];
    }
    return 1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int u[40000], v[40000], f[40000], order[40000];
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &f[i]);
    if (border_ring(n, m, u, v, f, order)) {
        for (int i = 0; i < m; i++) printf("%d ", order[i]);
        printf("\n");
    } else {
        printf("-1\n");
    }
    return 0;
}
