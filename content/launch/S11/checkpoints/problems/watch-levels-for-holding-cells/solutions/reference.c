#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BIG 1000000000
static int to[200000], cap_[200000], after_[200000], head_[2000], edges_ = 0;

static void one(int u, int v, int c) {
    to[edges_] = v;
    cap_[edges_] = c;
    after_[edges_] = head_[u];
    head_[u] = edges_++;
}

static void link_(int u, int v, int forward, int backward) {
    one(u, v, forward);
    one(v, u, backward);
}

static int flow_(int size) {
    static int level[2000], nxt[2000], queue[2000], path[2000];
    int total = 0;
    while (1) {
        for (int i = 0; i < size; i++) level[i] = -1;
        level[0] = 0;
        queue[0] = 0;
        int tail = 1;
        for (int h = 0; h < tail; h++)
            for (int e = head_[queue[h]]; e >= 0; e = after_[e])
                if (cap_[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[queue[h]] + 1;
                    queue[tail++] = to[e];
                }
        if (level[1] < 0) return total;
        for (int i = 0; i < size; i++) nxt[i] = head_[i];
        int depth = 0, u = 0;
        while (1) {
            if (u == 1) {
                int push = BIG;
                for (int i = 0; i < depth; i++)
                    if (cap_[path[i]] < push) push = cap_[path[i]];
                for (int i = 0; i < depth; i++) {
                    cap_[path[i]] -= push;
                    cap_[path[i] ^ 1] += push;
                }
                total += push;
                if (total >= BIG) return -1;
                depth = 0;
                u = 0;
                continue;
            }
            int e = nxt[u];
            while (e >= 0 && !(cap_[e] > 0 && level[to[e]] == level[u] + 1)) e = after_[e];
            nxt[u] = e;
            if (e >= 0) {
                path[depth++] = e;
                u = to[e];
            } else if (u == 0) {
                break;
            } else {
                level[u] = -1;
                u = to[path[--depth] ^ 1];
                nxt[u] = after_[nxt[u]];
            }
        }
    }
}

static int node(int cell, int t, int k) {
    if (t <= 1) return 0;
    if (t > k) return 1;
    return 2 + cell * (k - 1) + t - 2;
}

/* cost[i * k + t - 1] is the cost of level t for cell i (0-based). corridors and limits hold triples a b value,
   cells 1-based; a limit means level a - level b <= d. Returns the smallest cost, or -1. */
long long quietest_plan(int n, int k, const int* cost, int m, const int* corridors, int r, const int* limits) {
    int size = 2 + n * (k - 1);
    for (int i = 0; i < size; i++) head_[i] = -1;
    for (int i = 0; i < n; i++) {
        for (int t = 1; t <= k; t++) link_(node(i, t, k), node(i, t + 1, k), cost[i * k + t - 1], 0);
        for (int t = 2; t < k; t++) link_(node(i, t + 1, k), node(i, t, k), BIG, 0);
    }
    for (int j = 0; j < m; j++) {
        const int* c = corridors + 3 * j;
        for (int t = 2; t <= k; t++) link_(node(c[0] - 1, t, k), node(c[1] - 1, t, k), c[2], c[2]);
    }
    for (int j = 0; j < r; j++) {
        const int* c = limits + 3 * j;
        for (int t = 1; t <= k; t++) {
            int u = node(c[0] - 1, t, k), v = node(c[1] - 1, t - c[2], k);
            if (v != 0) link_(u, v, BIG, 0);
        }
    }
    return flow_(size);
}

int main(void) {
    static int cost[1200], corridors[900], limits[900];
    int n, k, m, r;
    if (scanf("%d %d %d %d", &n, &k, &m, &r) != 4) return 0;
    for (int i = 0; i < n * k; i++) scanf("%d", &cost[i]);
    for (int i = 0; i < 3 * m; i++) scanf("%d", &corridors[i]);
    for (int i = 0; i < 3 * r; i++) scanf("%d", &limits[i]);
    printf("%lld\n", quietest_plan(n, k, cost, m, corridors, r, limits));
    return 0;
}
