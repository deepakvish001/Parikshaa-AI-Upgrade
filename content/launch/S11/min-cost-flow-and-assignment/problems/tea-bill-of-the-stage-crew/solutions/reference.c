#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MV 700
#define ME 30000
static int head[MV], nxt[ME], to[ME], cp[ME], cs[ME], ecnt;

static void net_reset(int nodes) {
    for (int i = 0; i < nodes; i++) head[i] = -1;
    ecnt = 0;
}

static void add_one(int u, int v, int cap, int cost) {
    to[ecnt] = v; cp[ecnt] = cap; cs[ecnt] = cost; nxt[ecnt] = head[u]; head[u] = ecnt++;
}

static void add_edge(int u, int v, int cap, int cost) {
    add_one(u, v, cap, cost);
    add_one(v, u, 0, -cost);
}

static int augment(int s, int t, int nodes, long long limit, long long* unit) {
    static long long dist[MV];
    static int back[MV], waiting[MV], q[MV];
    for (int i = 0; i < nodes; i++) { dist[i] = 1000000000000000000LL; waiting[i] = 0; }
    int first = 0, size = 1;
    q[0] = s;
    dist[s] = 0;
    while (size > 0) {
        int u = q[first];
        first = (first + 1) % MV;
        size--;
        waiting[u] = 0;
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = to[e];
            if (cp[e] > 0 && dist[u] + cs[e] < dist[v]) {
                dist[v] = dist[u] + cs[e];
                back[v] = e;
                if (!waiting[v]) { waiting[v] = 1; q[(first + size) % MV] = v; size++; }
            }
        }
    }
    if (dist[t] >= limit) return 0;
    int push = 1000000000;
    for (int v = t; v != s; v = to[back[v] ^ 1]) if (cp[back[v]] < push) push = cp[back[v]];
    for (int v = t; v != s; v = to[back[v] ^ 1]) { cp[back[v]] -= push; cp[back[v] ^ 1] += push; }
    *unit = dist[t];
    return push;
}

/* d[i * m + j] is the travel cost of hand i to stage j, or -1. */
long long cheapest_crew(int n, int m, const int* c, const int* d) {
    int s = n + m, t = s + 1, nodes = n + m + 2;
    net_reset(nodes);
    for (int i = 0; i < n; i++) {
        add_edge(s, i, 1, 0);
        for (int j = 0; j < m; j++)
            if (d[i * m + j] >= 0) add_edge(i, n + j, 1, d[i * m + j]);
    }
    for (int j = 0; j < m; j++)
        for (int k = 1; k <= n; k++) add_edge(n + j, t, 1, c[j] * (2 * k - 1));
    long long total = 0, cost = 0;
    for (int hand = 1; hand <= n; hand++) {
        if (!augment(s, t, nodes, 1000000000000000000LL, &cost)) return -1;
        total += cost;
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int c[64], d[4096];
    for (int j = 0; j < m; j++) scanf("%d", &c[j]);
    for (int i = 0; i < n * m; i++) scanf("%d", &d[i]);
    printf("%lld\n", cheapest_crew(n, m, c, d));
    return 0;
}
