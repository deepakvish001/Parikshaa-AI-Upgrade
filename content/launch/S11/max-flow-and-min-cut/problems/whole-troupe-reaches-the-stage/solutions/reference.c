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

/* passages[3i], passages[3i+1], passages[3i+2] = u, v, c. Returns the earliest minute, or -1. */
int minutes_to_stage(int n, int m, int k, const int* passages) {
    int limit = n + k;
    Net net = net_new(2 + n * (limit + 1), 1 + limit * (n + m + 1));
    net_add(&net, 0, 2, k, 0);
    long long sent = 0;
    for (int t = 1; t <= limit; t++) {
        int base = 2 + t * n;
        for (int r = 0; r < n; r++) net_add(&net, base - n + r, base + r, k, 0);
        for (int i = 0; i < m; i++)
            net_add(&net, base - n + passages[3 * i] - 1, base + passages[3 * i + 1] - 1, passages[3 * i + 2], 0);
        net_add(&net, base + n - 1, 1, k, 0);
        sent += net_flow(&net, 0, 1);
        if (sent == k) return t;
    }
    return -1;
}

int main(void) {
    int n, m, k, passages[301];
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < 3 * m; i++) scanf("%d", &passages[i]);
    printf("%d\n", minutes_to_stage(n, m, k, passages));
    return 0;
}
