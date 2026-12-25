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
/* pay[i] is the cost of room i + 1; passage i joins pu[i] and pv[i] and takes pt[i]. Return the cost or -1. */
long long cheapest_block(int n, int m, const long long* pay, const int* pu, const int* pv, const int* pt) {
    const long long far = 1000000000000000000LL, huge = 1000000000000000LL;
    long long* dist = malloc((n + 1) * sizeof(long long));
    char* done = calloc(n + 1, 1);
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* len = malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) dist[i] = far, head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int k = i / 2, from = i % 2 ? pv[k] : pu[k];
        to[i] = i % 2 ? pu[k] : pv[k];
        len[i] = pt[k];
        nxt[i] = head[from];
        head[from] = i;
    }
    dist[1] = 0;
    for (;;) {
        int u = 0;
        for (int i = 1; i <= n; i++)
            if (!done[i] && dist[i] < far && (!u || dist[i] < dist[u])) u = i;
        if (!u) break;
        done[u] = 1;
        for (int e = head[u]; e >= 0; e = nxt[e])
            if (dist[u] + len[e] < dist[to[e]]) dist[to[e]] = dist[u] + len[e];
    }
    long long answer = 0;
    if (dist[n] < far) {
        Net net = net_new(2 * n + 2, n + 2 * m);
        int direct = 0;
        for (int r = 1; r <= n; r++) net_add(&net, 2 * r, 2 * r + 1, r == 1 || r == n ? huge : pay[r - 1], 0);
        for (int u = 1; u <= n; u++)
            for (int e = head[u]; e >= 0; e = nxt[e]) {
                int v = to[e];
                if (dist[u] < far && dist[u] + len[e] == dist[v]) {
                    if (u == 1 && v == n) direct = 1;
                    net_add(&net, 2 * u + 1, 2 * v, huge, 0);
                }
            }
        answer = direct ? -1 : net_run(&net, 2, 2 * n + 1);
        net_free(&net);
    }
    free(dist);
    free(done);
    free(head);
    free(nxt);
    free(to);
    free(len);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* pay = malloc(n * sizeof(long long));
    int* pu = malloc((m + 1) * sizeof(int));
    int* pv = malloc((m + 1) * sizeof(int));
    int* pt = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld", &pay[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &pu[i], &pv[i], &pt[i]);
    printf("%lld\n", cheapest_block(n, m, pay, pu, pv, pt));
    return 0;
}
