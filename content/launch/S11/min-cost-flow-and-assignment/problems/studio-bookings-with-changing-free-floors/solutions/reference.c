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

/* c[t - 1] floors are free on day t; request i wants days l[i]..r[i] for fee[i]. */
long long best_bookings(int d, int k, const int* c, const int* l, const int* r, const int* fee) {
    int s = d + 1, t = d + 2, nodes = d + 3, before = 0;
    net_reset(nodes);
    for (int day = 0; day <= d; day++) {
        int now = day < d ? c[day] : 0;
        int change = now - before;
        before = now;
        if (change > 0) add_edge(s, day, change, 0);
        else if (change < 0) add_edge(day, t, -change, 0);
        if (day < d) add_edge(day, day + 1, 1000, 0);
    }
    for (int i = 0; i < k; i++) add_edge(l[i] - 1, r[i], 1, -fee[i]);
    long long total = 0, cost = 0;
    int units;
    while ((units = augment(s, t, nodes, 1000000000000000000LL, &cost)) > 0) total -= units * cost;
    return total;
}

int main(void) {
    int d, k;
    if (scanf("%d %d", &d, &k) != 2) return 0;
    static int c[128], l[256], r[256], fee[256];
    for (int i = 0; i < d; i++) scanf("%d", &c[i]);
    for (int i = 0; i < k; i++) scanf("%d %d %d", &l[i], &r[i], &fee[i]);
    printf("%lld\n", best_bookings(d, k, c, l, r, fee));
    return 0;
}
