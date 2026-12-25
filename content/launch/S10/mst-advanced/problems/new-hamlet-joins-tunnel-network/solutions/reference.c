#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOG 14
static int up[LOG][15005], best[LOG][15005], depth_of[15005], tin[15005], size_of[15005], idx[15005];
static int lca(int x, int y) {
    if (depth_of[x] < depth_of[y]) { int t = x; x = y; y = t; }
    for (int k = LOG - 1; k >= 0; k--)
        if (depth_of[x] - (1 << k) >= depth_of[y]) x = up[k][x];
    if (x == y) return x;
    for (int k = LOG - 1; k >= 0; k--)
        if (up[k][x] != up[k][y]) { x = up[k][x]; y = up[k][y]; }
    return up[0][x];
}
static int dearest(int x, int top) {
    int result = 0;
    for (int k = LOG - 1; k >= 0; k--)
        if (depth_of[x] - (1 << k) >= depth_of[top]) {
            if (best[k][x] > result) result = best[k][x];
            x = up[k][x];
        }
    return result;
}
static int by_tin(const void* p, const void* q) { return tin[*(const int*)p] - tin[*(const int*)q]; }
typedef struct { int w, x, y; } Edge;
static int by_weight(const void* p, const void* q) {
    int a = ((const Edge*)p)->w, b = ((const Edge*)q)->w;
    return (a > b) - (a < b);
}
/* old tunnels u, v, w; offer j owns the next k[j] entries of a and c. Write the q smallest costs into out. */
void join_costs(int n, int q, const int* u, const int* v, const int* w, const int* k, const int* a, const int* c, long long* out) {
    static int head[15005], next_edge[30005], to[30005], cost[30005], order[15005], stack[40005], nodes[40005], dsu[40005];
    static Edge edges[60005];
    long long base = 0;
    for (int x = 0; x <= n; x++) {
        head[x] = -1;
        up[0][x] = 1;
        best[0][x] = 0;
        depth_of[x] = 0;
        size_of[x] = 1;
    }
    for (int i = 0, e = 0; i < n - 1; i++) {
        to[e] = v[i]; cost[e] = w[i]; next_edge[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; cost[e] = w[i]; next_edge[e] = head[v[i]]; head[v[i]] = e++;
        base += w[i];
    }
    int top = 1, count = 0;
    stack[0] = 1;
    while (top > 0) {
        int x = stack[--top];
        tin[x] = count;
        order[count++] = x;
        for (int e = head[x]; e >= 0; e = next_edge[e]) {
            int y = to[e];
            if (y != up[0][x]) {
                up[0][y] = x;
                best[0][y] = cost[e];
                depth_of[y] = depth_of[x] + 1;
                stack[top++] = y;
            }
        }
    }
    for (int i = n - 1; i > 0; i--) size_of[up[0][order[i]]] += size_of[order[i]];
    for (int lv = 1; lv < LOG; lv++)
        for (int x = 0; x <= n; x++) {
            int mid = up[lv - 1][x];
            up[lv][x] = up[lv - 1][mid];
            best[lv][x] = best[lv - 1][x] > best[lv - 1][mid] ? best[lv - 1][x] : best[lv - 1][mid];
        }
    int at = 0;
    for (int j = 0; j < q; j++) {
        int marked = k[j];
        memcpy(nodes, a + at, marked * sizeof(int));
        qsort(nodes, marked, sizeof(int), by_tin);
        int total_nodes = marked;
        for (int i = 0; i + 1 < marked; i++) nodes[total_nodes++] = lca(nodes[i], nodes[i + 1]);
        qsort(nodes, total_nodes, sizeof(int), by_tin);
        int hamlet = 0;
        for (int i = 0; i < total_nodes; i++)
            if (i == 0 || nodes[i] != nodes[i - 1]) nodes[hamlet++] = nodes[i];
        for (int i = 0; i < hamlet; i++) idx[nodes[i]] = i;
        int m = 0;
        for (int i = at; i < at + marked; i++) {
            edges[m].w = c[i];
            edges[m].x = idx[a[i]];
            edges[m++].y = hamlet;
        }
        at += marked;
        long long total = base;
        int chain = 0;
        for (int i = 0; i < hamlet; i++) {
            int x = nodes[i];
            while (chain > 0 && tin[x] >= tin[stack[chain - 1]] + size_of[stack[chain - 1]]) chain--;
            if (chain > 0) {
                int weight = dearest(x, stack[chain - 1]);
                total -= weight;
                edges[m].w = weight;
                edges[m].x = i;
                edges[m++].y = idx[stack[chain - 1]];
            }
            stack[chain++] = x;
        }
        for (int i = 0; i <= hamlet; i++) dsu[i] = i;
        qsort(edges, m, sizeof(Edge), by_weight);
        for (int i = 0; i < m; i++) {
            int x = edges[i].x, y = edges[i].y;
            while (dsu[x] != x) x = dsu[x] = dsu[dsu[x]];
            while (dsu[y] != y) y = dsu[y] = dsu[dsu[y]];
            if (x != y) {
                dsu[x] = y;
                total += edges[i].w;
            }
        }
        out[j] = total;
    }
}

int main(void) {
    static int u[15005], v[15005], w[15005], k[10005], a[20005], c[20005];
    static long long out[10005];
    int n, q, at = 0;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int j = 0; j < q; j++) {
        scanf("%d", &k[j]);
        for (int i = 0; i < k[j]; i++, at++) scanf("%d %d", &a[at], &c[at]);
    }
    join_costs(n, q, u, v, w, k, a, c, out);
    for (int j = 0; j < q; j++) printf("%lld\n", out[j]);
    return 0;
}
