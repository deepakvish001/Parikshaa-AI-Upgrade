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

static int enough(long long minute, long long total, int k, int w, const int* need, const int* ready, const int* per, char can[][41]) {
    int sink = w + k + 1;
    Net net = net_new(w + k + 2, w * k + w + k);
    for (int i = 0; i < w; i++) {
        long long pieces = minute > ready[i] ? (minute - ready[i]) / per[i] : 0;
        net_add(&net, 0, 1 + i, pieces < total ? pieces : total, 0);
        for (int j = 0; j < k; j++)
            if (can[i][j] == '1') net_add(&net, 1 + i, 1 + w + j, total, 0);
    }
    for (int j = 0; j < k; j++) net_add(&net, 1 + w + j, sink, need[j], 0);
    int ok = net_flow(&net, 0, sink) == total;
    free(net.head), free(net.level), free(net.it), free(net.queue), free(net.path), free(net.nx), free(net.to), free(net.cap);
    return ok;
}

/* Returns the earliest minute by which all pieces can be finished, or -1. */
long long earliest_minute(int k, int w, const int* need, const int* ready, const int* per, char can[][41]) {
    long long total = 0;
    for (int j = 0; j < k; j++) total += need[j];
    for (int j = 0; j < k; j++) {
        int any = 0;
        for (int i = 0; i < w; i++) any |= can[i][j] == '1';
        if (!any) return -1;
    }
    long long lo = 0, hi = 0;
    for (int i = 0; i < w; i++) {
        long long alone = ready[i] + per[i] * total;
        if (alone > hi) hi = alone;
    }
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (enough(mid, total, k, w, need, ready, per, can)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main(void) {
    int k, w, need[40], ready[40], per[40];
    char can[40][41];
    if (scanf("%d %d", &k, &w) != 2) return 0;
    for (int j = 0; j < k; j++) scanf("%d", &need[j]);
    for (int i = 0; i < w; i++) scanf("%d %d %40s", &ready[i], &per[i], can[i]);
    printf("%lld\n", earliest_minute(k, w, need, ready, per, can));
    return 0;
}
