#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[30005], sz[30005], safe[30005], hChild[30005], hSafe[30005], hGood[30005];
static int depth = 0, good = 0, rooms = 0;
static int first[30005], following[35005];

static void join(int u, int v) {
    while (parent[u] != u) u = parent[u];
    while (parent[v] != v) v = parent[v];
    if (u == v) return;
    if (sz[u] < sz[v]) {
        int t = u;
        u = v;
        v = t;
    }
    hChild[depth] = v;
    hSafe[depth] = safe[u];
    hGood[depth++] = good;
    if (safe[u] != safe[v]) {
        good += safe[u] ? sz[v] : sz[u];
        safe[u] = 1;
    }
    parent[v] = u;
    sz[u] += sz[v];
}

static void undo(int mark) {
    while (depth > mark) {
        int child = hChild[--depth];
        int root = parent[child];
        sz[root] -= sz[child];
        safe[root] = hSafe[depth];
        parent[child] = child;
        good = hGood[depth];
    }
}

static void add_keys(int from, int to, const int* du, const int* dv) {
    for (int c = from; c <= to; c++)
        for (int i = first[c]; i; i = following[i - 1]) join(du[i - 1], dv[i - 1]);
}

static void solve(int low, int high, const int* du, const int* dv, int* out) {
    if (low == high) {
        out[low - 1] = rooms - good;
        return;
    }
    int mid = (low + high) / 2;
    int mark = depth;
    add_keys(mid + 1, high, du, dv);
    solve(low, mid, du, dv, out);
    undo(mark);
    add_keys(low, mid, du, dv);
    solve(mid + 1, high, du, dv, out);
    undo(mark);
}
/* Door i joins du[i] and dv[i] and needs key dc[i]; out gets k numbers. */
void stranded_rooms(int n, int k, int m, const int* du, const int* dv, const int* dc, int e, const int* stairs, int* out) {
    rooms = n;
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        sz[i] = 1;
    }
    for (int i = 0; i < e; i++) safe[stairs[i]] = 1;
    good = e;
    for (int i = 0; i < m; i++) {
        following[i] = first[dc[i]];
        first[dc[i]] = i + 1;
    }
    add_keys(0, 0, du, dv);
    solve(1, k, du, dv, out);
}

int main(void) {
    int n, m, k, e;
    if (scanf("%d %d %d %d", &n, &m, &k, &e) != 4) return 0;
    int* stairs = (int*)malloc(e * sizeof(int));
    for (int i = 0; i < e; i++) scanf("%d", &stairs[i]);
    int* du = (int*)malloc((m + 1) * sizeof(int));
    int* dv = (int*)malloc((m + 1) * sizeof(int));
    int* dc = (int*)malloc((m + 1) * sizeof(int));
    int* out = (int*)calloc(k, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &du[i], &dv[i], &dc[i]);
    stranded_rooms(n, k, m, du, dv, dc, e, stairs, out);
    for (int i = 0; i < k; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
