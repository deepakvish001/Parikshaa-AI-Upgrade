#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define L 15
static int dep[30005], tin[30005], byTin[30005], up[L][30005], mn[L][30005];
static int head[30005], nxt[60010], to[60010], wid[60010];
static long long far_[30005];

static void build(int n, const int* a, const int* b, const int* w) {
    int m = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i + 1 < n; i++) {
        to[m] = b[i], wid[m] = w[i], nxt[m] = head[a[i]], head[a[i]] = m++;
        to[m] = a[i], wid[m] = w[i], nxt[m] = head[b[i]], head[b[i]] = m++;
    }
    static int stack[30005];
    int top = 0, clock = 0;
    up[0][1] = 1;
    mn[0][1] = 1000000000;
    stack[top++] = 1;
    while (top > 0) {
        int v = stack[--top];
        tin[v] = clock;
        byTin[clock++] = v;
        for (int e = head[v]; e >= 0; e = nxt[e]) {
            int u = to[e];
            if (u == up[0][v]) continue;
            up[0][u] = v;
            mn[0][u] = wid[e];
            dep[u] = dep[v] + 1;
            far_[u] = far_[v] + wid[e];
            stack[top++] = u;
        }
    }
    for (int j = 1; j < L; j++)
        for (int i = 0; i < n; i++) {
            int v = byTin[i], half = up[j - 1][v];
            up[j][v] = up[j - 1][half];
            mn[j][v] = mn[j - 1][v] < mn[j - 1][half] ? mn[j - 1][v] : mn[j - 1][half];
        }
}

static int lca(int a, int b) {
    if (dep[a] < dep[b]) {
        int t = a;
        a = b;
        b = t;
    }
    for (int j = 0; j < L; j++)
        if ((dep[a] - dep[b]) >> j & 1) a = up[j][a];
    if (a == b) return a;
    for (int j = L - 1; j >= 0; j--)
        if (up[j][a] != up[j][b]) a = up[j][a], b = up[j][b];
    return up[0][a];
}

static inline int narrowest(int v, int above) {
    int d = dep[v] - dep[above], best = 1000000000;
    for (int j = 0; j < L; j++)
        if (d >> j & 1) {
            if (mn[j][v] < best) best = mn[j][v];
            v = up[j][v];
        }
    return best;
}

static int byNumber(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* vs gets the listed junctions and their meeting points, in entry order; returns how many */
static int small_tree(const int* listed, int k, int* vs) {
    static int key[60010];
    for (int i = 0; i < k; i++) key[i] = tin[listed[i]];
    qsort(key, k, sizeof(int), byNumber);
    int m = k;
    for (int i = 0; i + 1 < k; i++) key[m++] = tin[lca(byTin[key[i]], byTin[key[i + 1]])];
    qsort(key, m, sizeof(int), byNumber);
    int size = 0;
    for (int i = 0; i < m; i++)
        if (i == 0 || key[i] != key[i - 1]) vs[size++] = byTin[key[i]];
    return size;
}


static int group[30005];

static int find(int x) {
    while (group[x] != x) x = group[x] = group[group[x]];
    return x;
}

static int wider(const void* x, const void* y) {
    return ((const int*)y)[0] - ((const int*)x)[0];
}


void width_sums(int n, const int* a, const int* b, const int* w, int q, const int* start, const int* listed, long long* out) {
    static int vs[60010], links[30005 * 2][3];
    static long long farms[30005];
    build(n, a, b, w);
    for (int i = 0; i < q; i++) {
        int size = small_tree(listed + start[i], start[i + 1] - start[i], vs);
        for (int j = 0; j < size; j++) group[vs[j]] = vs[j], farms[vs[j]] = 0;
        for (int j = start[i]; j < start[i + 1]; j++) farms[listed[j]] = 1;
        for (int j = 1; j < size; j++) {
            int top = lca(vs[j - 1], vs[j]);
            links[j - 1][0] = narrowest(vs[j], top);
            links[j - 1][1] = vs[j];
            links[j - 1][2] = top;
        }
        qsort(links, size - 1, sizeof(links[0]), wider);
        long long total = 0;
        for (int j = 0; j + 1 < size; j++) {
            int x = find(links[j][1]), y = find(links[j][2]);
            total += links[j][0] * farms[x] * farms[y];
            group[x] = y;
            farms[y] += farms[x];
        }
        out[i] = total;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int a[30005], b[30005], w[30005], start[30005], listed[30005];
    for (int i = 0; i + 1 < n; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    static long long out[30005];
    int used = 0;
    for (int i = 0; i < q; i++) {
        int k;
        scanf("%d", &k);
        start[i] = used;
        while (k--) scanf("%d", &listed[used++]);
    }
    start[q] = used;
    width_sums(n, a, b, w, q, start, listed, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
