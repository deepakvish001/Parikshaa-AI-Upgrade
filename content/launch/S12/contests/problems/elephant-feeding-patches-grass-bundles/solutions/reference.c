#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NODES 520
#define ROOM 16000
static int head[NODES], nxt[ROOM], to_node[ROOM], cap[ROOM], level_of[NODES], pointer_at[NODES], edge_count;

static void half(int a, int b, int c) {
    to_node[edge_count] = b;
    cap[edge_count] = c;
    nxt[edge_count] = head[a];
    head[a] = edge_count++;
}

static void add_link(int a, int b, int there, int back) {
    half(a, b, there);
    half(b, a, back);
}

static int push_flow(int at, int limit) {
    if (at == 1) return limit;
    for (; pointer_at[at] >= 0; pointer_at[at] = nxt[pointer_at[at]]) {
        int e = pointer_at[at];
        if (cap[e] > 0 && level_of[to_node[e]] == level_of[at] - 1) {
            int got = push_flow(to_node[e], limit < cap[e] ? limit : cap[e]);
            if (got > 0) {
                cap[e] -= got;
                cap[e ^ 1] += got;
                return got;
            }
        }
    }
    level_of[at] = -1;
    return 0;
}

static long long max_flow(int nodes) {
    long long flow = 0;
    int order[NODES];
    while (1) {
        for (int i = 0; i < nodes; i++) level_of[i] = -1;
        level_of[1] = 0;
        order[0] = 1;
        int count = 1;
        for (int h = 0; h < count; h++) {
            int at = order[h];
            for (int e = head[at]; e >= 0; e = nxt[e])
                if (level_of[to_node[e]] < 0 && cap[e ^ 1] > 0) {
                    level_of[to_node[e]] = level_of[at] + 1;
                    order[count++] = to_node[e];
                }
        }
        if (level_of[0] < 0) return flow;
        for (int i = 0; i < nodes; i++) pointer_at[i] = head[i];
        for (int got = push_flow(0, 1000000000); got > 0; got = push_flow(0, 1000000000)) flow += got;
    }
}

/* cost[p * (K + 1) + x] is the cost of x bundles on patch p. */
long long min_cost(int R, int C, int K, int T, int W, const int* cost) {
    int nodes = 2 + R * C * K, shift = T - K;
    edge_count = 0;
    for (int i = 0; i < nodes; i++) head[i] = -1;
    long long base = 0;
    for (int p = 0; p < R * C; p++) {
        int black = (p / C + p % C) % 2 == 1;
        for (int x = 0; x <= K; x++) {
            int from = x == 0 ? 0 : 2 + p * K + x - 1;
            int target = x == K ? 1 : 2 + p * K + x;
            add_link(from, target, cost[p * (K + 1) + (black ? K - x : x)], 0);
        }
        for (int t = 1; t < K; t++) add_link(2 + p * K + t, 2 + p * K + t - 1, 1000000000, 0);
    }
    for (int p = 0; p < R * C; p++) {
        for (int side = 0; side < 2; side++) {
            if (side == 0 && p % C + 1 >= C) continue;
            if (side == 1 && p + C >= R * C) continue;
            int q = side == 0 ? p + 1 : p + C;
            int odd = (p / C + p % C) % 2 == 1;
            int a = odd ? q : p, b = odd ? p : q;
            for (int t = -2 * K; t <= 3 * K; t++) {
                int u = t <= 0 ? 0 : t > K ? 1 : 2 + a * K + t - 1;
                int v = t - shift <= 0 ? 0 : t - shift > K ? 1 : 2 + b * K + t - shift - 1;
                if (u == v) continue;
                if (u < 2 && v < 2) base += W;
                else add_link(u, v, W, W);
            }
        }
    }
    return base + max_flow(nodes);
}

int main(void) {
    int R, C, K, T, W;
    if (scanf("%d %d %d %d %d", &R, &C, &K, &T, &W) != 5) return 0;
    int* cost = (int*)malloc(R * C * (K + 1) * sizeof(int));
    for (int i = 0; i < R * C * (K + 1); i++) scanf("%d", &cost[i]);
    printf("%lld\n", min_cost(R, C, K, T, W, cost));
    free(cost);
    return 0;
}
