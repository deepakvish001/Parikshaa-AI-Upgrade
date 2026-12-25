#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[17][40005];
static int depth_of[40005];
static long long dist_of[40005];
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

/* parent[i] and length[i] describe the cable above pole i. Writes one pole per query into answers. */
void test_poles(int n, const int* parent, const int* length, int q, const int* us, const int* vs, int* answers) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        depth_of[i] = depth_of[parent[i]] + 1;
        dist_of[i] = dist_of[parent[i]] + length[i];
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    for (int t = 0; t < q; t++) {
        int u = us[t], v = vs[t];
        int top = meet(u, v);
        long long total = dist_of[u] + dist_of[v] - 2 * dist_of[top];
        int from_u = 2 * (dist_of[u] - dist_of[top]) >= total;
        int start = from_u ? u : v;
        int x = start;
        for (int k = levels - 1; k >= 0; k--) {
            int y = up[k][x];
            if (2 * (dist_of[start] - dist_of[y]) <= total) x = y;
        }
        int above = up[0][x];
        long long here = total - 2 * (dist_of[start] - dist_of[x]);
        long long next_gap = 2 * (dist_of[start] - dist_of[above]) - total;
        if (above != x && (next_gap < here || (next_gap == here && !from_u))) x = above;
        answers[t] = x;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[40005], length[40005], us[30005], vs[30005], answers[30005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    for (int t = 0; t < q; t++) scanf("%d %d", &us[t], &vs[t]);
    test_poles(n, parent, length, q, us, vs, answers);
    for (int t = 0; t < q; t++) printf("%d\n", answers[t]);
    return 0;
}
