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

/* g[i * c + j] is the brightness of tile (i, j). */
long long best_mats(int r, int c, int k, const int* g) {
    int s = r * c, t = s + 1, nodes = r * c + 2;
    int dx[] = {-1, 1, 0, 0}, dy[] = {0, 0, -1, 1};
    net_reset(nodes);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int here = i * c + j;
            if ((i + j) % 2) { add_edge(here, t, 1, 0); continue; }
            add_edge(s, here, 1, 0);
            for (int d = 0; d < 4; d++) {
                int x = i + dx[d], y = j + dy[d];
                if (x >= 0 && x < r && y >= 0 && y < c) add_edge(here, x * c + y, 1, -abs(g[here] - g[x * c + y]));
            }
        }
    long long total = 0, cost = 0;
    for (int mat = 1; mat <= k; mat++) {
        if (!augment(s, t, nodes, 1000000000000000000LL, &cost)) return -1;
        total -= cost;
    }
    return total;
}

int main(void) {
    int r, c, k;
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    static int g[128];
    for (int i = 0; i < r * c; i++) scanf("%d", &g[i]);
    printf("%lld\n", best_mats(r, c, k, g));
    return 0;
}
