#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[16][30005], low[16][30005];
static int levels;

static void build(int n, const int* parent, const int* rating) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    for (int i = 1; i <= n; i++) {
        up[0][i] = i == 1 ? 0 : parent[i];
        low[0][i] = rating[i];
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) {
            up[k][i] = up[k - 1][up[k - 1][i]];
            int a = low[k - 1][i], b = low[k - 1][up[k - 1][i]];
            low[k][i] = a < b ? a : b;
        }
}

/* The volts left of a surge of w from pole u. build(n, parent, rating) has been called once. */
int surge_left(const int* rating, int u, int w) {
    int x = u;
    while (w > 0) {
        for (int k = levels - 1; k >= 0; k--)
            if (low[k][x] > w) x = up[k][x];
        if (x == 0) break;
        w %= rating[x];
        x = up[0][x];
    }
    return w;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[30005], rating[30005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &rating[i]);
    build(n, parent, rating);
    for (int t = 0; t < q; t++) {
        int u, w;
        scanf("%d %d", &u, &w);
        printf("%d\n", surge_left(rating, u, w));
    }
    return 0;
}
