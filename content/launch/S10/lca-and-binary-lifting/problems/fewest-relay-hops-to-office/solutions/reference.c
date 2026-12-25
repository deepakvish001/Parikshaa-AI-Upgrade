#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[17][40005], best[17][40005], hop[17][40005];
static int depth_of[40005], top_of[40005];

static int higher(int a, int b) {
    return top_of[b] < top_of[a] ? b : a;
}

static void build(int n, const int* parent, const int* range) {
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    for (int i = 1; i <= n; i++) {
        up[0][i] = i == 1 ? 1 : parent[i];
        depth_of[i] = i == 1 ? 0 : depth_of[parent[i]] + 1;
        top_of[i] = depth_of[i] > range[i] ? depth_of[i] - range[i] : 0;
        best[0][i] = i;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) {
            up[k][i] = up[k - 1][up[k - 1][i]];
            best[k][i] = higher(best[k - 1][i], best[k - 1][up[k - 1][i]]);
        }
    for (int i = 1; i <= n; i++) {
        int x = i, chosen = i;
        int count = (range[i] < depth_of[i] ? range[i] : depth_of[i]) + 1;
        for (int k = 0; k < levels; k++)
            if (count >> k & 1) {
                chosen = higher(chosen, best[k][x]);
                x = up[k][x];
            }
        hop[0][i] = chosen;
    }
    for (int k = 1; k < 17; k++)
        for (int i = 1; i <= n; i++) hop[k][i] = hop[k - 1][hop[k - 1][i]];
}

/* The fewest sends from u to v. build(n, parent, range) has been called once. */
int fewest_hops(int u, int v) {
    int goal = depth_of[v];
    if (u == v) return 0;
    if (top_of[u] <= goal) return 1;
    int x = u, done = 0;
    for (int k = 16; k >= 0; k--) {
        int y = hop[k][x];
        if (top_of[y] > goal) {
            x = y;
            done += 1 << k;
        }
    }
    return top_of[hop[0][x]] <= goal ? done + 2 : -1;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[40005], range[40005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &range[i]);
    build(n, parent, range);
    for (int t = 0; t < q; t++) {
        int u, v;
        scanf("%d %d", &u, &v);
        printf("%d\n", fewest_hops(u, v));
    }
    return 0;
}
