#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long t;
    int u;
} Item;

static Item heap[100005];
static int heap_size = 0;

static void heap_push(long long t, int u) {
    int at = heap_size++;
    while (at > 0 && heap[(at - 1) / 2].t > t) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at].t = t;
    heap[at].u = u;
}

static Item heap_pop(void) {
    Item top = heap[0], last = heap[--heap_size];
    int at = 0;
    while (2 * at + 1 < heap_size) {
        int c = 2 * at + 1;
        if (c + 1 < heap_size && heap[c + 1].t < heap[c].t) c++;
        if (heap[c].t >= last.t) break;
        heap[at] = heap[c];
        at = c;
    }
    if (heap_size > 0) heap[at] = last;
    return top;
}

long long earliest_arrival(int n, int (*roads)[5], int m) {
    static int head[20005], next_edge[60005], to[60005], road_of[60005];
    static long long best[20005];
    int edges = 0;
    for (int i = 1; i <= n; i++) head[i] = -1, best[i] = -1;
    for (int i = 0; i < m; i++) {
        if (roads[i][2] > roads[i][3]) continue;
        for (int side = 0; side < 2; side++) {
            int a = roads[i][side];
            to[edges] = roads[i][1 - side];
            road_of[edges] = i;
            next_edge[edges] = head[a];
            head[a] = edges++;
        }
    }
    best[1] = 0;
    heap_push(0, 1);
    while (heap_size > 0) {
        Item top = heap_pop();
        long long t = top.t;
        int u = top.u;
        if (t > best[u]) continue;
        if (u == n) return t;
        for (int e = head[u]; e >= 0; e = next_edge[e]) {
            int v = to[e], i = road_of[e];
            long long w = roads[i][2], g = roads[i][3], c = g + roads[i][4];
            long long p = t % c;
            long long arrive = (p + w <= g ? t : t + c - p) + w;
            if (best[v] < 0 || arrive < best[v]) {
                best[v] = arrive;
                heap_push(arrive, v);
            }
        }
    }
    return -1;
}

int main(void) {
    int n, m;
    static int roads[30005][5];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++)
        for (int j = 0; j < 5; j++) scanf("%d", &roads[i][j]);
    printf("%lld\n", earliest_arrival(n, roads, m));
    return 0;
}
