#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[17][40005];
static int depth_of[40005], size_of[40005], order_of[40005], free_at[40005];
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

static int by_order(const void* a, const void* b) {
    return order_of[*(const int*)a] - order_of[*(const int*)b];
}

static void build(int n, const int* parent) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 1; i <= n; i++) size_of[i] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        depth_of[i] = depth_of[parent[i]] + 1;
    }
    for (int i = n; i >= 2; i--) size_of[parent[i]] += size_of[i];
    free_at[1] = 1;
    for (int i = 2; i <= n; i++) {
        order_of[i] = free_at[parent[i]];
        free_at[parent[i]] += size_of[i];
        free_at[i] = order_of[i] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
}

/* The answer for one day. build(n, parent) has been called once; line may be reordered. */
int deepest_switch(int* line, int k, int m) {
    qsort(line, k, sizeof(int), by_order);
    int best = 1;
    for (int i = 0; i + m <= k; i++) {
        int top = meet(line[i], line[i + m - 1]);
        if (depth_of[top] > depth_of[best] || (depth_of[top] == depth_of[best] && top < best)) best = top;
    }
    return best;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[40005], line[60005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    build(n, parent);
    for (int t = 0; t < q; t++) {
        int k, m;
        scanf("%d %d", &k, &m);
        for (int i = 0; i < k; i++) scanf("%d", &line[i]);
        printf("%d\n", deepest_switch(line, k, m));
    }
    return 0;
}
