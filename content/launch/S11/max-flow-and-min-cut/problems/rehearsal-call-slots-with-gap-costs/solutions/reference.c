#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int n, m;
    int *head, *nx, *to, *level, *it, *queue, *path;
    long long* cap;
} Net;

static Net net_new(int n, int edges) {
    Net g;
    g.n = n;
    g.m = 0;
    g.head = (int*)malloc(n * sizeof(int));
    g.level = (int*)malloc(n * sizeof(int));
    g.it = (int*)malloc(n * sizeof(int));
    g.queue = (int*)malloc(n * sizeof(int));
    g.path = (int*)malloc(n * sizeof(int));
    g.nx = (int*)malloc((2 * edges + 2) * sizeof(int));
    g.to = (int*)malloc((2 * edges + 2) * sizeof(int));
    g.cap = (long long*)malloc((2 * edges + 2) * sizeof(long long));
    for (int i = 0; i < n; i++) g.head[i] = -1, g.level[i] = -1;
    return g;
}

static void net_arc(Net* g, int u, int v, long long c) {
    g->nx[g->m] = g->head[u];
    g->head[u] = g->m;
    g->to[g->m] = v;
    g->cap[g->m++] = c;
}

static int net_add(Net* g, int u, int v, long long c, long long back) {
    net_arc(g, u, v, c);
    net_arc(g, v, u, back);
    return g->m - 2;
}

static long long net_flow(Net* g, int s, int t) {
    long long total = 0;
    int *level = g->level, *it = g->it, *q = g->queue, *path = g->path, *to = g->to, *nx = g->nx;
    long long* cap = g->cap;
    while (1) {
        for (int i = 0; i < g->n; i++) level[i] = -1;
        level[s] = 0;
        q[0] = s;
        for (int h = 0, size = 1; h < size; h++)
            for (int e = g->head[q[h]]; e >= 0; e = nx[e])
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[q[h]] + 1;
                    q[size++] = to[e];
                }
        if (level[t] < 0) return total;
        for (int i = 0; i < g->n; i++) it[i] = g->head[i];
        int len = 0, u = s;
        while (1) {
            if (u == t) {
                long long f = cap[path[0]];
                for (int i = 1; i < len; i++)
                    if (cap[path[i]] < f) f = cap[path[i]];
                for (int i = 0; i < len; i++) cap[path[i]] -= f, cap[path[i] ^ 1] += f;
                total += f;
                len = 0;
                u = s;
                continue;
            }
            int e = it[u];
            while (e >= 0 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = nx[e];
            it[u] = e;
            if (e >= 0) {
                path[len++] = e;
                u = to[e];
            } else if (u == s) {
                break;
            } else {
                level[u] = -1;
                u = to[path[--len] ^ 1];
                it[u] = nx[it[u]];
            }
        }
    }
}

/* cost[i*k+t] is for actor i and slot t (from 0); pairs[3j..3j+2] = u, v, w, actors from 1. */
long long cheapest_schedule(int n, int k, int m, const int* cost, const int* pairs) {
    Net net = net_new(2 + n * (k - 1), n * k + m * (k - 1));
    for (int i = 0; i < n; i++) {
        int first = 2 + i * (k - 1);
        net_add(&net, 0, first, cost[i * k], 0);
        for (int t = 1; t < k - 1; t++) net_add(&net, first + t - 1, first + t, cost[i * k + t], 1000000000000LL);
        net_add(&net, first + k - 2, 1, cost[i * k + k - 1], 0);
    }
    for (int j = 0; j < m; j++)
        for (int t = 0; t < k - 1; t++) {
            int a = 2 + (pairs[3 * j] - 1) * (k - 1) + t, b = 2 + (pairs[3 * j + 1] - 1) * (k - 1) + t;
            net_add(&net, a, b, pairs[3 * j + 2], pairs[3 * j + 2]);
        }
    return net_flow(&net, 0, 1);
}

int main(void) {
    int n, k, m, cost[800], pairs[900];
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    for (int i = 0; i < n * k; i++) scanf("%d", &cost[i]);
    for (int i = 0; i < 3 * m; i++) scanf("%d", &pairs[i]);
    printf("%lld\n", cheapest_schedule(n, k, m, cost, pairs));
    return 0;
}
