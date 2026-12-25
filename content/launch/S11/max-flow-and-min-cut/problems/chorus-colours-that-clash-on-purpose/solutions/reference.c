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
/* Every table is given row by row: white and red r x c, across r x (c - 1), down (r - 1) x c. */
long long most_applause(int r, int c, const int* white, const int* red, const int* across, const int* down) {
    int end = r * c + 1;
    Net net = net_new(end + 1, 4 * r * c);
    long long total = 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int node = i * c + j + 1;
            int w = white[i * c + j], v = red[i * c + j];
            if ((i + j) % 2) {
                w = red[i * c + j];
                v = white[i * c + j];
            }
            total += w + v;
            net_add(&net, 0, node, w, 0);
            net_add(&net, node, end, v, 0);
            if (j + 1 < c) {
                int k = across[i * (c - 1) + j];
                total += k;
                net_add(&net, node, node + 1, k, k);
            }
            if (i + 1 < r) {
                int k = down[i * c + j];
                total += k;
                net_add(&net, node, node + c, k, k);
            }
        }
    long long answer = total - net_run(&net, 0, end);
    net_free(&net);
    return answer;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    static int white[900], red[900], across[900], down[900];
    for (int i = 0; i < r * c; i++) scanf("%d", &white[i]);
    for (int i = 0; i < r * c; i++) scanf("%d", &red[i]);
    for (int i = 0; i < r * (c - 1); i++) scanf("%d", &across[i]);
    for (int i = 0; i < (r - 1) * c; i++) scanf("%d", &down[i]);
    printf("%lld\n", most_applause(r, c, white, red, across, down));
    return 0;
}
