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
/* pair i joins pu[i] and pv[i] with chemistry pw[i]. Fill p, q and group, and return the group's size. */
int best_group(int n, int m, const int* fee, const int* pu, const int* pv, const int* pw, long long* p, long long* q,
               int* group) {
    long long deg[101] = {0}, top = 0, under = 0;
    for (int i = 0; i < m; i++) {
        deg[pu[i]] += pw[i];
        deg[pv[i]] += pw[i];
        top += pw[i];
    }
    for (int i = 0; i < n; i++) under += fee[i];
    for (;;) {
        Net net = net_new(n + 2, n + m);
        long long gain = 0;
        for (int v = 1; v <= n; v++) {
            long long score = under * deg[v] - 2 * top * fee[v - 1];
            if (score > 0) {
                net_add(&net, 0, v, score, 0);
                gain += score;
            } else {
                net_add(&net, v, n + 1, -score, 0);
            }
        }
        for (int i = 0; i < m; i++) net_add(&net, pu[i], pv[i], under * pw[i], under * pw[i]);
        gain -= net_run(&net, 0, n + 1);
        if (gain == 0) {
            char reach[102] = {0};
            int order[102], size = 1, k = 0;
            reach[n + 1] = 1;
            order[0] = n + 1;
            for (int at = 0; at < size; at++)
                for (int e = net.head[order[at]]; e >= 0; e = net.nxt[e])
                    if (net.cap[e ^ 1] > 0 && !reach[net.to[e]]) {
                        reach[net.to[e]] = 1;
                        order[size++] = net.to[e];
                    }
            for (int v = 1; v <= n; v++)
                if (!reach[v]) group[k++] = v;
            long long a = top, b = under;
            while (b) {
                long long t = a % b;
                a = b;
                b = t;
            }
            *p = top / a;
            *q = under / a;
            net_free(&net);
            return k;
        }
        net_layers(&net, 0, n + 1);
        top = 0;
        under = 0;
        for (int i = 0; i < m; i++)
            if (net.level[pu[i]] >= 0 && net.level[pv[i]] >= 0) top += pw[i];
        for (int v = 1; v <= n; v++)
            if (net.level[v] >= 0) under += fee[v - 1];
        net_free(&net);
    }
}

int main(void) {
    int n, m, fee[100], pu[1000], pv[1000], pw[1000], group[100];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &fee[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &pu[i], &pv[i], &pw[i]);
    long long p, q;
    int k = best_group(n, m, fee, pu, pv, pw, &p, &q, group);
    printf("%lld %lld\n%d\n", p, q, k);
    for (int i = 0; i < k; i++) printf("%s%d", i ? " " : "", group[i]);
    printf("\n");
    return 0;
}
