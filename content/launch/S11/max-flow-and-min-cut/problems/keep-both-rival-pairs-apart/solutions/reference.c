#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int size, used;
    int *head, *nxt, *to, *level, *it, *order;
    long long* cap;
} Net;

static Net net_new(int size, int calls) {
    Net g;
    g.size = size;
    g.used = 0;
    g.head = malloc(size * sizeof(int));
    g.level = malloc(size * sizeof(int));
    g.it = malloc(size * sizeof(int));
    g.order = malloc(size * sizeof(int));
    g.nxt = malloc((2 * calls + 1) * sizeof(int));
    g.to = malloc((2 * calls + 1) * sizeof(int));
    g.cap = malloc((2 * calls + 1) * sizeof(long long));
    for (int i = 0; i < size; i++) g.head[i] = -1;
    return g;
}

static void net_free(Net* g) {
    free(g->head);
    free(g->level);
    free(g->it);
    free(g->order);
    free(g->nxt);
    free(g->to);
    free(g->cap);
}

static void net_half(Net* g, int u, int v, long long c) {
    g->to[g->used] = v;
    g->cap[g->used] = c;
    g->nxt[g->used] = g->head[u];
    g->head[u] = g->used++;
}

static void net_add(Net* g, int u, int v, long long c, long long back) {
    net_half(g, u, v, c);
    net_half(g, v, u, back);
}

static int net_layers(Net* g, int s, int t) {
    for (int i = 0; i < g->size; i++) g->level[i] = -1;
    g->level[s] = 0;
    g->order[0] = s;
    int size = 1;
    for (int k = 0; k < size; k++) {
        int u = g->order[k];
        for (int e = g->head[u]; e >= 0; e = g->nxt[e])
            if (g->cap[e] > 0 && g->level[g->to[e]] < 0) {
                g->level[g->to[e]] = g->level[u] + 1;
                g->order[size++] = g->to[e];
            }
    }
    return g->level[t] >= 0;
}

static long long net_push(Net* g, int u, int t, long long most) {
    if (u == t) return most;
    for (; g->it[u] >= 0; g->it[u] = g->nxt[g->it[u]]) {
        int e = g->it[u], v = g->to[e];
        if (g->cap[e] > 0 && g->level[v] == g->level[u] + 1) {
            long long got = net_push(g, v, t, g->cap[e] < most ? g->cap[e] : most);
            if (got > 0) {
                g->cap[e] -= got;
                g->cap[e ^ 1] += got;
                return got;
            }
        }
    }
    g->level[u] = -1;
    return 0;
}

static long long net_run(Net* g, int s, int t) {
    long long total = 0, got;
    while (net_layers(g, s, t)) {
        for (int i = 0; i < g->size; i++) g->it[i] = g->head[i];
        while ((got = net_push(g, s, t, 9000000000000000000LL)) > 0) total += got;
    }
    return total;
}
/* door i joins du[i] and dv[i] and costs dc[i]. Return the smallest total cost. */
long long cheapest_separation(int n, int m, const int* du, const int* dv, const int* dc, int a, int b, int x, int y) {
    const long long huge = 1000000000000000LL;
    long long best = 4 * huge;
    for (int turn = 0; turn < 2; turn++) {
        Net net = net_new(n + 2, m + 4);
        for (int i = 0; i < m; i++) net_add(&net, du[i], dv[i], dc[i], dc[i]);
        net_add(&net, 0, a, huge, 0);
        net_add(&net, 0, turn ? y : x, huge, 0);
        net_add(&net, b, n + 1, huge, 0);
        net_add(&net, turn ? x : y, n + 1, huge, 0);
        long long got = net_run(&net, 0, n + 1);
        if (got < best) best = got;
        net_free(&net);
    }
    return best;
}

int main(void) {
    int n, m, a, b, x, y;
    if (scanf("%d %d %d %d %d %d", &n, &m, &a, &b, &x, &y) != 6) return 0;
    int* du = malloc((m + 1) * sizeof(int));
    int* dv = malloc((m + 1) * sizeof(int));
    int* dc = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &du[i], &dv[i], &dc[i]);
    printf("%lld\n", cheapest_separation(n, m, du, dv, dc, a, b, x, y));
    return 0;
}
