#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[17][40005];
static int depth_of[40005];
static int levels;

static int dist_between(int a, int b) {
    int total = depth_of[a] + depth_of[b];
    if (depth_of[a] < depth_of[b]) { int t = a; a = b; b = t; }
    int d = depth_of[a] - depth_of[b];
    for (int k = 0; k < levels; k++)
        if (d >> k & 1) a = up[k][a];
    if (a != b) {
        for (int k = levels - 1; k >= 0; k--)
            if (up[k][a] != up[k][b]) {
                a = up[k][a];
                b = up[k][b];
            }
        a = up[0][a];
    }
    return total - 2 * depth_of[a];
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

/* 1 if one walk can pass all k poles, else 0. build(n, parent) has been called once. */
int on_one_route(const int* poles, int k) {
    int a = poles[0];
    for (int i = 0; i < k; i++)
        if (depth_of[poles[i]] > depth_of[a]) a = poles[i];
    int b = a, length = 0;
    for (int i = 0; i < k; i++) {
        int away = dist_between(a, poles[i]);
        if (away > length) {
            length = away;
            b = poles[i];
        }
    }
    for (int i = 0; i < k; i++)
        if (dist_between(a, poles[i]) + dist_between(poles[i], b) != length) return 0;
    return 1;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[40005], poles[60005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    build(n, parent);
    for (int t = 0; t < q; t++) {
        int k;
        scanf("%d", &k);
        for (int i = 0; i < k; i++) scanf("%d", &poles[i]);
        puts(on_one_route(poles, k) ? "YES" : "NO");
    }
    return 0;
}
