#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[1700], nxt[40000], to[40000], cap[40000], level[1700], pointer[1700], edges;

static void arc(int a, int b, int c) {
    to[edges] = b;
    cap[edges] = c;
    nxt[edges] = head[a];
    head[a] = edges++;
}

static void add(int a, int b, int c) {
    arc(a, b, c);
    arc(b, a, 0);
}

static int push(int u, int sink, int limit) {
    if (u == sink) return limit;
    for (; pointer[u] >= 0; pointer[u] = nxt[pointer[u]]) {
        int e = pointer[u];
        if (cap[e] > 0 && level[to[e]] == level[u] + 1) {
            int sent = push(to[e], sink, limit < cap[e] ? limit : cap[e]);
            if (sent > 0) {
                cap[e] -= sent;
                cap[e ^ 1] += sent;
                return sent;
            }
        }
    }
    return 0;
}

static long long max_flow(int n, int source, int sink) {
    long long total = 0;
    int order[1700];
    while (1) {
        for (int i = 0; i < n; i++) level[i] = -1;
        level[source] = 0;
        order[0] = source;
        int size = 1;
        for (int k = 0; k < size; k++)
            for (int e = head[order[k]]; e >= 0; e = nxt[e])
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[order[k]] + 1;
                    order[size++] = to[e];
                }
        if (level[sink] < 0) return total;
        for (int i = 0; i < n; i++) pointer[i] = head[i];
        int sent;
        while ((sent = push(source, sink, 1000000000)) > 0) total += sent;
    }
}

/* v holds the h * w values row by row; return the largest score */
long long best_score(int h, int w, int P, int Q, const int* v) {
    int source = h * w, sink = h * w + 1;
    for (int i = 0; i < h * w + 2; i++) head[i] = -1;
    edges = 0;
    long long constant = 0;
    int cost[1600] = {0};
    for (int r = 0; r < h; r++)
        for (int c = 0; c < w; c++) {
            int here = r * w + c;
            int black = (r + c) % 2;
            if (black) {
                constant -= v[here];
                cost[here] += v[here];
            } else {
                cost[here] -= v[here];
            }
            int side[2][2] = {{r, c + 1}, {r + 1, c}};
            for (int k = 0; k < 2; k++)
                if (side[k][0] < h && side[k][1] < w) {
                    int there = side[k][0] * w + side[k][1];
                    if (black) add(there, here, P);
                    else add(here, there, P);
                }
            for (int y = c - 1; y <= c + 1; y += 2)
                if (r + 1 < h && y >= 0 && y < w) {
                    int there = (r + 1) * w + y;
                    if (black) {
                        constant -= Q;
                        cost[here] += Q;
                        add(there, here, Q);
                    } else {
                        cost[here] -= Q;
                        add(here, there, Q);
                    }
                }
        }
    for (int here = 0; here < h * w; here++) {
        if (cost[here] > 0) {
            add(here, sink, cost[here]);
        } else {
            constant += cost[here];
            add(source, here, -cost[here]);
        }
    }
    return -(constant + max_flow(h * w + 2, source, sink));
}

int main(void) {
    int h, w, P, Q;
    if (scanf("%d %d %d %d", &h, &w, &P, &Q) != 4) return 0;
    static int v[1600];
    for (int i = 0; i < h * w; i++) scanf("%d", &v[i]);
    printf("%lld\n", best_score(h, w, P, Q, v));
    return 0;
}
