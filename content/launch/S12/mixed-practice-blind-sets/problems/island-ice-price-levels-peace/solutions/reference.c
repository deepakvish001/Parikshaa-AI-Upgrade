#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BIG 1000000000000LL
#define ROOM 20000

static int first[1000], nxt[ROOM], to[ROOM], level[1000], pointer[1000], used;
static long long cap[ROOM];

static void arc(int a, int b, long long c) {
    to[used] = b;
    cap[used] = c;
    nxt[used] = first[a];
    first[a] = used++;
}

static void join(int a, int b, long long forward, long long backward) {
    arc(a, b, forward);
    arc(b, a, backward);
}

static long long push(int a, long long limit) {
    if (a == 1) return limit;
    while (pointer[a] >= 0) {
        int e = pointer[a], b = to[e];
        if (cap[e] > 0 && level[b] == level[a] + 1) {
            long long got = push(b, limit < cap[e] ? limit : cap[e]);
            if (got > 0) {
                cap[e] -= got;
                cap[e ^ 1] += got;
                return got;
            }
        }
        pointer[a] = nxt[e];
    }
    return 0;
}

static int node_of(int i, int k, int K) {
    return k == 1 ? 0 : k > K ? 1 : 2 + i * (K - 1) + k - 2;
}

/* cost[i * K + j] is island i at level j + 1; rules holds m groups t, u, v, w. Returns the total or -1. */
long long least_trouble(int n, int K, int m, const int* cost, const int* rules) {
    int nodes = n * (K - 1) + 2, queue[1000];
    used = 0;
    for (int a = 0; a < nodes; a++) first[a] = -1;
    for (int i = 0; i < n; i++)
        for (int k = 1; k <= K; k++) join(node_of(i, k, K), node_of(i, k + 1, K), cost[i * K + k - 1], BIG);
    for (int r = 0; r < m; r++) {
        int t = rules[4 * r], u = rules[4 * r + 1], v = rules[4 * r + 2], w = rules[4 * r + 3];
        if (t == 1)
            for (int k = 2; k <= K; k++) join(node_of(u - 1, k, K), node_of(v - 1, k, K), w, 0);
        else
            for (int k = w + 2 > 1 ? w + 2 : 1; k <= K; k++)
                join(node_of(u - 1, k, K), node_of(v - 1, k - w, K), BIG, 0);
    }
    long long flow = 0;
    while (flow < BIG) {
        for (int a = 0; a < nodes; a++) level[a] = -1;
        level[0] = 0;
        queue[0] = 0;
        int tail = 1;
        for (int head = 0; head < tail; head++)
            for (int e = first[queue[head]]; e >= 0; e = nxt[e])
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[queue[head]] + 1;
                    queue[tail++] = to[e];
                }
        if (level[1] < 0) break;
        for (int a = 0; a < nodes; a++) pointer[a] = first[a];
        while (flow < BIG) {
            long long got = push(0, BIG);
            if (got == 0) break;
            flow += got;
        }
    }
    return flow >= BIG ? -1 : flow;
}

int main(void) {
    static int cost[800], rules[1200];
    int n, K, m;
    if (scanf("%d %d %d", &n, &K, &m) != 3) return 0;
    for (int i = 0; i < n * K; i++) if (scanf("%d", &cost[i]) != 1) return 0;
    for (int i = 0; i < 4 * m; i++) if (scanf("%d", &rules[i]) != 1) return 0;
    printf("%lld\n", least_trouble(n, K, m, cost, rules));
    return 0;
}
