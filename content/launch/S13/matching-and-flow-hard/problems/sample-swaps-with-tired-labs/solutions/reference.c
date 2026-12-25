#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[102], next_edge[2800], to[2800], cap[2800], edges = 0;
static long long price[2800];

static void add_edge(int a, int b, int c, long long p) {
    to[edges] = b;
    cap[edges] = c;
    price[edges] = p;
    next_edge[edges] = head[a];
    head[a] = edges++;
    to[edges] = a;
    cap[edges] = 0;
    price[edges] = -p;
    next_edge[edges] = head[b];
    head[b] = edges++;
}

/* Offer i is u[i], v[i], w[i] with laboratories counted from 1. Returns the largest profit. */
long long best_swaps(int n, const long long* h, int m, const int* u, const int* v, const int* w) {
    int nodes = 2 * n + 2, source = 2 * n, sink = 2 * n + 1; /* j receives at node j and sends at node n + j */
    int sent[50] = {0}, received[50] = {0}, extra[50] = {0}, missing[50] = {0};
    long long profit = 0;
    int left = 0;
    for (int a = 0; a < nodes; a++) head[a] = -1;
    for (int i = 0; i < m; i++) {
        int a = u[i] - 1, b = v[i] - 1;
        sent[a]++;
        received[b]++;
        if (w[i] > 0) { /* accepted: the edge can only be undone, for w */
            profit += w[i];
            extra[b]++;
            missing[a]++;
            left++;
            add_edge(b, n + a, 1, w[i]);
        } else {
            add_edge(n + a, b, 1, -(long long)w[i]);
        }
    }
    for (int j = 0; j < n; j++) {
        int steps = sent[j] < received[j] ? sent[j] : received[j];
        for (int x = 1; x <= steps; x++) add_edge(j, n + j, 1, h[j] * (2 * x - 1));
        if (extra[j]) add_edge(source, j, extra[j], 0);
        if (missing[j]) add_edge(n + j, sink, missing[j], 0);
    }
    const long long INF = 1000000000000000000LL;
    long long height[102] = {0}, dist[102];
    int came[102], done[102];
    while (left > 0) {
        for (int a = 0; a < nodes; a++) {
            dist[a] = INF;
            done[a] = 0;
        }
        dist[source] = 0;
        while (1) {
            int a = -1;
            for (int b = 0; b < nodes; b++)
                if (!done[b] && dist[b] < INF && (a < 0 || dist[b] < dist[a])) a = b;
            if (a < 0) break;
            done[a] = 1;
            for (int e = head[a]; e >= 0; e = next_edge[e]) {
                if (!cap[e]) continue;
                int b = to[e];
                long long nd = dist[a] + price[e] + height[a] - height[b];
                if (nd < dist[b]) {
                    dist[b] = nd;
                    came[b] = e;
                }
            }
        }
        for (int a = 0; a < nodes; a++)
            if (dist[a] < INF) height[a] += dist[a];
        for (int a = sink; a != source; a = to[came[a] ^ 1]) {
            cap[came[a]]--;
            cap[came[a] ^ 1]++;
        }
        left--;
        profit -= height[sink];
    }
    return profit;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long h[50];
    static int u[600], v[600], w[600];
    for (int j = 0; j < n; j++) scanf("%lld", &h[j]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", best_swaps(n, h, m, u, v, w));
    return 0;
}
