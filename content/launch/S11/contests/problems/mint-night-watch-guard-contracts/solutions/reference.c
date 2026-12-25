#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[210], nxt[3000], to[3000], cap[3000], edges;
static long long cost[3000];

static void add_edge(int u, int v, int c, long long w) {
    to[edges] = v, cap[edges] = c, cost[edges] = w, nxt[edges] = head[u], head[u] = edges++;
    to[edges] = u, cap[edges] = 0, cost[edges] = -w, nxt[edges] = head[v], head[v] = edges++;
}

/* offers[3*i .. 3*i+2] are l, r, c. Returns the smallest total fee, or -1 when the rules cannot be kept. */
long long cheapest_watch(int t, const int* lo, const int* hi, int n, const int* offers) {
    int source = t + 1, sink = t + 2, nodes = t + 3;
    for (int u = 0; u < nodes; u++) head[u] = -1;
    edges = 0;
    int need = 0, before = 0;
    for (int night = 0; night <= t; night++) {
        int now = night < t ? hi[night] : 0;
        int change = now - before;
        before = now;
        if (change > 0) add_edge(source, night, change, 0), need += change;
        else if (change < 0) add_edge(night, sink, -change, 0);
        if (night < t) add_edge(night, night + 1, hi[night] - lo[night], 0);
    }
    for (int i = 0; i < n; i++) add_edge(offers[3 * i] - 1, offers[3 * i + 1], 1, offers[3 * i + 2]);
    const long long inf = 1LL << 60;
    long long pot[210] = {0}, dist[210], total = 0;
    int came[210], done[210];
    while (need > 0) {
        for (int u = 0; u < nodes; u++) dist[u] = inf, done[u] = 0;
        dist[source] = 0;
        for (;;) {
            int u = -1;
            for (int v = 0; v < nodes; v++)
                if (!done[v] && dist[v] < inf && (u < 0 || dist[v] < dist[u])) u = v;
            if (u < 0) break;
            done[u] = 1;
            for (int e = head[u]; e >= 0; e = nxt[e]) {
                if (!cap[e]) continue;
                int v = to[e];
                long long nd = dist[u] + pot[u] + cost[e] - pot[v];
                if (nd < dist[v]) dist[v] = nd, came[v] = e;
            }
        }
        if (dist[sink] >= inf) return -1;
        for (int u = 0; u < nodes; u++)
            if (dist[u] < inf) pot[u] += dist[u];
        int push = need;
        for (int v = sink; v != source; v = to[came[v] ^ 1])
            if (cap[came[v]] < push) push = cap[came[v]];
        for (int v = sink; v != source; v = to[came[v] ^ 1]) cap[came[v]] -= push, cap[came[v] ^ 1] += push;
        need -= push;
        total += push * (pot[sink] - pot[source]);
    }
    return total;
}

int main(void) {
    int t, n;
    if (scanf("%d %d", &t, &n) != 2) return 0;
    int lo[205], hi[205], offers[1805];
    for (int i = 0; i < t; i++) scanf("%d", &lo[i]);
    for (int i = 0; i < t; i++) scanf("%d", &hi[i]);
    for (int i = 0; i < 3 * n; i++) scanf("%d", &offers[i]);
    printf("%lld\n", cheapest_watch(t, lo, hi, n, offers));
    return 0;
}
