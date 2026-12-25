#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A leftist heap: node i is deal i, the largest key (depth of the last station) is on top. */
static int key[30005], worth[30005], lower_a[30005], lower_b[30005], rank_of[30005];

static int meld(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (key[a] < key[b]) {
        int t = a;
        a = b;
        b = t;
    }
    lower_b[a] = meld(lower_b[a], b);
    if (rank_of[lower_a[a]] < rank_of[lower_b[a]]) {
        int t = lower_a[a];
        lower_a[a] = lower_b[a];
        lower_b[a] = t;
    }
    rank_of[a] = rank_of[lower_b[a]] + 1;
    return a;
}

/* parent[i] and cost[i] for i = 1..n (parent[1] = 0); deal i is v[i], u[i], p[i], i = 1..m. Fills best[1..n]. */
void best_branches(int n, const int* parent, const int* cost, int m, const int* v, const int* u, const int* p,
                   long long* best) {
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* top = (int*)calloc(n + 1, sizeof(int));
    for (int x = 2; x <= n; x++) depth[x] = depth[parent[x]] + 1;
    for (int i = 0; i <= n; i++) best[i] = 0;
    for (int i = 1; i <= m; i++) {
        key[i] = depth[u[i]];
        worth[i] = p[i];
        rank_of[i] = 1;
        top[v[i]] = meld(top[v[i]], i);
    }
    for (int x = n; x >= 1; x--) {
        int heap = top[x], left = cost[x];
        while (left > 0 && heap) {
            int paid = left < worth[heap] ? left : worth[heap];
            left -= paid;
            worth[heap] -= paid;
            if (worth[heap] == 0) heap = meld(lower_a[heap], lower_b[heap]);
        }
        while (heap && key[heap] == depth[x]) {
            best[x] += worth[heap];
            heap = meld(lower_a[heap], lower_b[heap]);
        }
        best[parent[x]] += best[x];
        top[parent[x]] = meld(top[parent[x]], heap);
    }
    free(depth);
    free(top);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* cost = (int*)calloc(n + 1, sizeof(int));
    int* v = (int*)calloc(m + 1, sizeof(int));
    int* u = (int*)calloc(m + 1, sizeof(int));
    int* p = (int*)calloc(m + 1, sizeof(int));
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &cost[i]);
    for (int i = 1; i <= m; i++) scanf("%d %d %d", &v[i], &u[i], &p[i]);
    best_branches(n, parent, cost, m, v, u, p, best);
    for (int i = 1; i <= n; i++) printf("%lld%c", best[i], i < n ? ' ' : '\n');
    free(parent);
    free(cost);
    free(v);
    free(u);
    free(p);
    free(best);
    return 0;
}
