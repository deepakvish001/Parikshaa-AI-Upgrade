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


#define FAR 1000000000000000000LL
static long long first[30005], second_[30005];
static int source[30005];

static void offer(int v, long long value, int origin) {
    if (value < first[v]) {
        second_[v] = first[v];
        first[v] = value;
        source[v] = origin;
    } else if (value < second_[v]) second_[v] = value;
}


void count_idle(int n, const int* a, const int* b, const int* w, int q, const int* start, const int* listed, const int* when, long long* out) {
    static int vs[60010], above[60010];
    build(n, a, b, w);
    for (int v = 0; v <= n; v++) first[v] = second_[v] = FAR, source[v] = 0;
    for (int i = 0; i < q; i++) {
        int m = small_tree(listed + start[i], start[i + 1] - start[i], vs);
        for (int j = 1; j < m; j++) above[j] = lca(vs[j - 1], vs[j]);
        for (int j = start[i]; j < start[i + 1]; j++) offer(listed[j], when[j], listed[j]);
        for (int j = m - 1; j > 0; j--) {
            int v = vs[j], top = above[j];
            offer(top, first[v] + far_[v] - far_[top], v);
        }
        for (int j = 1; j < m; j++) {
            int v = vs[j], top = above[j];
            long long value = source[top] != v ? first[top] : second_[top];
            offer(v, value + far_[v] - far_[top], top);
        }
        long long idle = 0;
        for (int j = start[i]; j < start[i + 1]; j++) {
            int v = listed[j];
            if ((source[v] != v ? first[v] : second_[v]) <= when[j]) idle++;
        }
        out[i] = idle;
        for (int j = 0; j < m; j++) first[vs[j]] = second_[vs[j]] = FAR, source[vs[j]] = 0;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int a[30005], b[30005], w[30005], start[30005], listed[30005];
    for (int i = 0; i + 1 < n; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    static long long out[30005];
    static int when[30005];
    int used = 0;
    for (int i = 0; i < q; i++) {
        int k;
        scanf("%d", &k);
        start[i] = used;
        for (; k--; used++) scanf("%d %d", &listed[used], &when[used]);
    }
    start[q] = used;
    count_idle(n, a, b, w, q, start, listed, when, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
