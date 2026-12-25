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

/* Passage i points from u[i] to v[i]; turning it costs w[i]. */
long long cheapest_flips(int n, int m, const int* u, const int* v, const int* w) {
    static int diff[MV];
    for (int x = 0; x <= n; x++) diff[x] = 0;
    for (int i = 0; i < m; i++) { diff[u[i]]++; diff[v[i]]--; }
    for (int x = 1; x <= n; x++)
        if (diff[x] % 2) return -1;
    int s = 0, t = n + 1, nodes = n + 2;
    net_reset(nodes);
    for (int i = 0; i < m; i++) add_edge(u[i], v[i], 1, w[i]);
    for (int x = 1; x <= n; x++) {
        if (diff[x] > 0) add_edge(s, x, diff[x] / 2, 0);
        else if (diff[x] < 0) add_edge(x, t, -diff[x] / 2, 0);
    }
    long long total = 0, cost = 0;
    int units;
    while ((units = augment(s, t, nodes, 1000000000000000000LL, &cost)) > 0) total += units * cost;
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int u[512], v[512], w[512];
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", cheapest_flips(n, m, u, v, w));
    return 0;
}
