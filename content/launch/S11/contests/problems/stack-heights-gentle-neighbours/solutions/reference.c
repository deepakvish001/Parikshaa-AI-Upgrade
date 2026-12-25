#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int to[40000], nxt_edge[40000], head[600], level[600], at_edge[600];
static long long room[40000];
static int edge_count = 0, sink_node;

static void add(int u, int v, long long c) {
    to[edge_count] = v;
    room[edge_count] = c;
    nxt_edge[edge_count] = head[u];
    head[u] = edge_count++;
}

static void edge(int u, int v, long long forward, long long backward) {
    add(u, v, forward);
    add(v, u, backward);
}

static long long send(int u, long long limit) {
    if (u == sink_node) return limit;
    for (; at_edge[u] >= 0; at_edge[u] = nxt_edge[at_edge[u]]) {
        int e = at_edge[u], v = to[e];
        if (room[e] == 0 || level[v] != level[u] + 1) continue;
        long long got = send(v, limit < room[e] ? limit : room[e]);
        if (got > 0) {
            room[e] -= got;
            room[e ^ 1] += got;
            return got;
        }
    }
    level[u] = -1;
    return 0;
}

static long long max_flow(int source) {
    long long total = 0;
    int line[600];
    while (1) {
        for (int i = 0; i <= sink_node; i++) level[i] = -1;
        level[source] = 0;
        line[0] = source;
        for (int i = 0, size = 1; i < size; i++)
            for (int e = head[line[i]]; e >= 0; e = nxt_edge[e])
                if (room[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[line[i]] + 1;
                    line[size++] = to[e];
                }
        if (level[sink_node] < 0) return total;
        for (int i = 0; i <= sink_node; i++) at_edge[i] = head[i];
        for (long long got = send(source, 4000000000000000000LL); got > 0; got = send(source, 4000000000000000000LL))
            total += got;
    }
}
/* cost[i * k + x] is the cost of height x at place i, pairs[j] is {a, b, w, d}. Returns the smallest total. */
long long cheapest_heights(int n, int k, const int* cost, int m, int (*pairs)[4]) {
    long long far = 1000000000000LL;
    int steps = k - 1, source = n * steps;
    sink_node = source + 1;
    for (int i = 0; i <= sink_node; i++) head[i] = -1;
    for (int i = 0; i < n; i++) {
        int base = i * steps;
        edge(source, base, cost[i * k], 0);
        for (int x = 1; x < steps; x++) edge(base + x - 1, base + x, cost[i * k + x], far);
        edge(base + steps - 1, sink_node, cost[i * k + steps], 0);
    }
    for (int j = 0; j < m; j++) {
        int u = (pairs[j][0] - 1) * steps, v = (pairs[j][1] - 1) * steps, w = pairs[j][2], d = pairs[j][3];
        for (int x = 0; x < steps; x++) {
            edge(u + x, v + x, w, w);
            if (x >= d) {
                edge(u + x, v + x - d, far, 0);
                edge(v + x, u + x - d, far, 0);
            }
        }
    }
    return max_flow(source);
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    static int cost[40 * 12];
    for (int i = 0; i < n * k; i++) scanf("%d", &cost[i]);
    static int pairs[200][4];
    for (int j = 0; j < m; j++)
        scanf("%d %d %d %d", &pairs[j][0], &pairs[j][1], &pairs[j][2], &pairs[j][3]);
    printf("%lld\n", cheapest_heights(n, k, cost, m, pairs));
    return 0;
}
