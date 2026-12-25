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
/* lane i goes from lu[i] to lv[i] with limits lo[i] and hi[i]. Return the fewest crews, or -1. */
long long fewest_crews(int n, int m, const int* lu, const int* lv, const int* lo, const int* hi) {
    int source = 0, sink = n + 1;
    Net net = net_new(n + 2, m + n + 1);
    long long* owe = calloc(n + 2, sizeof(long long));
    for (int i = 0; i < m; i++) {
        owe[lu[i]] -= lo[i];
        owe[lv[i]] += lo[i];
        net_add(&net, lu[i], lv[i], hi[i] - lo[i], 0);
    }
    long long need = 0, answer = -1;
    for (int s = 1; s <= n; s++) {
        if (owe[s] > 0) {
            net_add(&net, source, s, owe[s], 0);
            need += owe[s];
        } else if (owe[s] < 0) {
            net_add(&net, s, sink, -owe[s], 0);
        }
    }
    int back = net.used;
    net_add(&net, n, 1, 1000000000000LL, 0);
    if (net_run(&net, source, sink) == need) {
        long long first = net.cap[back + 1];
        net.cap[back] = net.cap[back + 1] = 0;
        answer = first - net_run(&net, n, 1);
    }
    net_free(&net);
    free(owe);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int lu[1001], lv[1001], lo[1001], hi[1001];
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &lu[i], &lv[i], &lo[i], &hi[i]);
    printf("%lld\n", fewest_crews(n, m, lu, lv, lo, hi));
    return 0;
}
