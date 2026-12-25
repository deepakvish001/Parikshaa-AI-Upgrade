#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[17][40005], low[17][40005];
static int depth_of[40005];
static int levels;

static int meet(int a, int b) {
    if (depth_of[a] < depth_of[b]) { int t = a; a = b; b = t; }
    int d = depth_of[a] - depth_of[b];
    for (int k = 0; k < levels; k++)
        if (d >> k & 1) a = up[k][a];
    if (a == b) return a;
    for (int k = levels - 1; k >= 0; k--)
        if (up[k][a] != up[k][b]) {
            a = up[k][a];
            b = up[k][b];
        }
    return up[0][a];
}

static int weakest(int x, int steps) {
    int best = 1000000000;
    for (int k = 0; k < levels; k++)
        if (steps >> k & 1) {
            if (low[k][x] < best) best = low[k][x];
            x = up[k][x];
        }
    return best;
}

static void build(int n, const int* parent, const int* rating) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    low[0][1] = 1000000000;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        low[0][i] = rating[i];
        depth_of[i] = depth_of[parent[i]] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) {
            up[k][i] = up[k - 1][up[k - 1][i]];
            int a = low[k - 1][i], b = low[k - 1][up[k - 1][i]];
            low[k][i] = a < b ? a : b;
        }
}

/* The pole where a load of w from u towards v stops. build(n, parent, rating) has been called once. */
int stop_pole(const int* parent, int u, int v, int w) {
    int top = meet(u, v);
    int x = u;
    for (int k = levels - 1; k >= 0; k--)
        if (depth_of[x] - (1 << k) >= depth_of[top] && low[k][x] >= w) x = up[k][x];
    if (x != top) return x;
    int need = depth_of[v] - depth_of[top];
    if (weakest(v, need) >= w) return v;
    int y = v;
    for (int k = levels - 1; k >= 0; k--)
        if ((1 << k) < need && weakest(up[k][y], need - (1 << k)) < w) {
            y = up[k][y];
            need -= 1 << k;
        }
    return parent[y];
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[40005], rating[40005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &rating[i]);
    build(n, parent, rating);
    for (int t = 0; t < q; t++) {
        int u, v, w;
        scanf("%d %d %d", &u, &v, &w);
        printf("%d\n", stop_pole(parent, u, v, w));
    }
    return 0;
}
