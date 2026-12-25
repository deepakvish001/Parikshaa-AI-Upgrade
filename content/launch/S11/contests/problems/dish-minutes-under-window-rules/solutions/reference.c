#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int first_arc[310], next_arc[6000], to_arc[6000], room_arc[6000], arcs;
static long long price_arc[6000];

static void one(int a, int b, int r, long long p) {
    to_arc[arcs] = b;
    room_arc[arcs] = r;
    price_arc[arcs] = p;
    next_arc[arcs] = first_arc[a];
    first_arc[a] = arcs++;
}

static void arc(int a, int b, int r, long long p) {
    one(a, b, r, p);
    one(b, a, 0, -p);
}

/* rules[4 * j ..] = l, r, lo, hi. Writes the best worth and returns 1, or returns 0 when there is no plan. */
int best_plan(int n, int m, const int* u, const int* g, const int* rules, long long* best) {
    int source = n + 1, sink = n + 2, size = n + 3;
    const int BIG = 1000000000;
    arcs = 0;
    for (int v = 0; v < size; v++) first_arc[v] = -1;
    for (int t = 1; t <= n; t++) {
        arc(t - 1, t, BIG, u[t - 1]);
        arc(t, t - 1, BIG, 0);
    }
    for (int j = 0; j < m; j++) {
        const int* q = rules + 4 * j;
        arc(q[0] - 1, q[1], BIG, q[3]);
        arc(q[1], q[0] - 1, BIG, -q[2]);
    }
    for (int v = 0; v <= n; v++) {
        int b = (v ? g[v - 1] : 0) - (v < n ? g[v] : 0);
        if (b > 0) arc(v, sink, b, 0);
        else if (b < 0) arc(source, v, -b, 0);
    }
    long long pi[310] = {0}, dist[310];
    int come[310], done[310];
    int changed = 1;
    for (int round = 0; round <= size && changed; round++) {
        changed = 0;
        for (int a = 0; a < size; a++)
            for (int e = first_arc[a]; e >= 0; e = next_arc[e])
                if (room_arc[e] && pi[a] + price_arc[e] < pi[to_arc[e]]) {
                    pi[to_arc[e]] = pi[a] + price_arc[e];
                    changed = 1;
                }
    }
    if (changed) return 0;
    long long total = 0;
    const long long FAR = 1000000000000000000LL;
    while (1) {
        for (int v = 0; v < size; v++) {
            dist[v] = FAR;
            done[v] = 0;
        }
        dist[source] = 0;
        while (1) {
            int a = -1;
            for (int v = 0; v < size; v++)
                if (!done[v] && dist[v] < FAR && (a < 0 || dist[v] < dist[a])) a = v;
            if (a < 0) break;
            done[a] = 1;
            for (int e = first_arc[a]; e >= 0; e = next_arc[e]) {
                if (!room_arc[e]) continue;
                int b = to_arc[e];
                long long nd = dist[a] + pi[a] + price_arc[e] - pi[b];
                if (nd < dist[b]) {
                    dist[b] = nd;
                    come[b] = e;
                }
            }
        }
        if (dist[sink] == FAR) break;
        for (int v = 0; v < size; v++)
            if (dist[v] < FAR) pi[v] += dist[v];
        int add = BIG;
        for (int v = sink; v != source; v = to_arc[come[v] ^ 1])
            if (room_arc[come[v]] < add) add = room_arc[come[v]];
        for (int v = sink; v != source; v = to_arc[come[v] ^ 1]) {
            room_arc[come[v]] -= add;
            room_arc[come[v] ^ 1] += add;
        }
        total += add * pi[sink];
    }
    *best = total;
    return 1;
}

int main(void) {
    int n, m;
    static int u[305], g[305], rules[2405];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &u[i]);
    for (int i = 0; i < n; i++) scanf("%d", &g[i]);
    for (int i = 0; i < 4 * m; i++) scanf("%d", &rules[i]);
    long long best = 0;
    if (best_plan(n, m, u, g, rules, &best)) printf("%lld\n", best);
    else printf("NO\n");
    return 0;
}
