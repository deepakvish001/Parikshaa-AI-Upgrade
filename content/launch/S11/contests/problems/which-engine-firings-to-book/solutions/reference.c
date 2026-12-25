#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int from, to, cap; long long cost; int next; } Edge;

static Edge pool[2000];
static int head_[210], used_;

static void add_one(int a, int b, int cap, long long cost) {
    Edge e = {a, b, cap, cost, head_[a]};
    pool[used_] = e;
    head_[a] = used_++;
}

static void add_edge(int a, int b, int cap, long long cost) {
    add_one(a, b, cap, cost);
    add_one(b, a, 0, -cost);
}

/* offers[j] = {l, r, v}. Write the largest total into value and return 1, or return 0. */
int best_income(int days, const int* lo, const int* hi, int n, int (*offers)[3], long long* value) {
    for (int d = 0; d < days; d++)
        if (lo[d] > n) return 0;
    int source = days + 1, sink = days + 2, size = days + 3;
    used_ = 0;
    for (int x = 0; x < size; x++) head_[x] = -1;
    int extra[210] = {0};
    extra[0] += n;
    extra[days] -= n;
    for (int d = 0; d < days; d++) {
        int top = hi[d] < n ? hi[d] : n;
        add_edge(d, d + 1, top - lo[d], 0);
        extra[d] -= n - top;
        extra[d + 1] += n - top;
    }
    for (int j = 0; j < n; j++) add_edge(offers[j][0] - 1, offers[j][1], 1, -offers[j][2]);
    int need = 0;
    for (int x = 0; x <= days; x++) {
        if (extra[x] > 0) {
            add_edge(source, x, extra[x], 0);
            need += extra[x];
        } else if (extra[x] < 0) add_edge(x, sink, -extra[x], 0);
    }
    const long long INF = 1LL << 60;
    long long pot[210], dist[210], total = 0;
    int done[210], via[210];
    for (int x = 0; x < size; x++) pot[x] = INF;
    pot[source] = 0;
    for (int step = -1; step <= days; step++) {
        int x = step < 0 ? source : step;
        if (pot[x] == INF) continue;
        for (int i = head_[x]; i >= 0; i = pool[i].next)
            if (pool[i].cap > 0 && pot[x] + pool[i].cost < pot[pool[i].to]) pot[pool[i].to] = pot[x] + pool[i].cost;
    }
    for (int x = 0; x < size; x++)
        if (pot[x] == INF) pot[x] = 0;
    while (need > 0) {
        for (int x = 0; x < size; x++) dist[x] = INF, done[x] = 0;
        dist[source] = 0;
        while (1) {
            int x = -1;
            for (int y = 0; y < size; y++)
                if (!done[y] && dist[y] < INF && (x < 0 || dist[y] < dist[x])) x = y;
            if (x < 0) break;
            done[x] = 1;
            for (int i = head_[x]; i >= 0; i = pool[i].next) {
                int y = pool[i].to;
                long long far = dist[x] + pool[i].cost + pot[x] - pot[y];
                if (pool[i].cap > 0 && far < dist[y]) dist[y] = far, via[y] = i;
            }
        }
        if (dist[sink] == INF) return 0;
        for (int x = 0; x < size; x++)
            if (dist[x] < INF) pot[x] += dist[x];
        int send = need;
        for (int x = sink; x != source; x = pool[via[x]].from)
            if (pool[via[x]].cap < send) send = pool[via[x]].cap;
        for (int x = sink; x != source; x = pool[via[x]].from) {
            pool[via[x]].cap -= send;
            pool[via[x] ^ 1].cap += send;
        }
        need -= send;
        total += send * (pot[sink] - pot[source]);
    }
    *value = -total;
    return 1;
}

int main(void) {
    int days, n, lo[200], hi[200], offers[300][3];
    if (scanf("%d %d", &days, &n) != 2) return 0;
    for (int d = 0; d < days; d++) scanf("%d", &lo[d]);
    for (int d = 0; d < days; d++) scanf("%d", &hi[d]);
    for (int j = 0; j < n; j++) scanf("%d %d %d", &offers[j][0], &offers[j][1], &offers[j][2]);
    long long value;
    if (best_income(days, lo, hi, n, offers, &value)) printf("%lld\n", value);
    else printf("IMPOSSIBLE\n");
    return 0;
}
