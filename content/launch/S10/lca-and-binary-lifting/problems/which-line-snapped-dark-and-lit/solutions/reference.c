#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[17][40005];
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

static void build(int n, const int* parent) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        depth_of[i] = depth_of[parent[i]] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
}

/* The count of possible lines for one report. build(n, parent) has been called once. */
int suspect_lines(const int* dark, int k, const int* lit, int m) {
    int top = dark[0];
    for (int i = 0; i < k; i++) top = meet(top, dark[i]);
    int safe = 0;
    for (int i = 0; i < m; i++) {
        int depth = depth_of[meet(top, lit[i])];
        if (depth > safe) safe = depth;
    }
    return depth_of[top] - safe;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[40005], dark[60005], lit[60005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    build(n, parent);
    for (int t = 0; t < q; t++) {
        int k, m;
        scanf("%d %d", &k, &m);
        for (int i = 0; i < k; i++) scanf("%d", &dark[i]);
        for (int i = 0; i < m; i++) scanf("%d", &lit[i]);
        printf("%d\n", suspect_lines(dark, k, lit, m));
    }
    return 0;
}
