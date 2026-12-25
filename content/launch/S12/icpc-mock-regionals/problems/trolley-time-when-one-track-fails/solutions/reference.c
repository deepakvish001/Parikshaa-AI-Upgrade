#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key;
    int x, p, e;
} Item;

typedef struct {
    long long value;
    int low, high;
} Cand;

static int start[20005], fill_at[20005], to_node[60005], to_edge[60005];
static Item heap[120005];

static void dijkstra(int source, int n, const int* w, long long* dist, int* parent, int* via, int* order) {
    for (int i = 0; i <= n; i++) dist[i] = -1;
    int held = 1, made = 0;
    heap[0] = (Item){0, source, 0, -1};
    while (held > 0) {
        Item top = heap[0], last = heap[--held];
        int v = 0;
        while (2 * v + 1 < held) {
            int c = 2 * v + 1;
            if (c + 1 < held && heap[c + 1].key < heap[c].key) c++;
            if (heap[c].key >= last.key) break;
            heap[v] = heap[c];
            v = c;
        }
        if (held > 0) heap[v] = last;
        int x = top.x;
        if (dist[x] >= 0) continue;
        dist[x] = top.key;
        parent[x] = top.p;
        via[x] = top.e;
        order[made++] = x;
        for (int i = start[x]; i < start[x + 1]; i++) {
            int y = to_node[i];
            if (dist[y] >= 0) continue;
            Item add = {top.key + w[to_edge[i]], y, x, to_edge[i]};
            int at = held++;
            while (at > 0 && heap[(at - 1) / 2].key > add.key) {
                heap[at] = heap[(at - 1) / 2];
                at = (at - 1) / 2;
            }
            heap[at] = add;
        }
    }
    for (int i = made; i < n; i++) order[i] = 0;
}

static int by_value(const void* a, const void* b) {
    long long x = ((const Cand*)a)->value, y = ((const Cand*)b)->value;
    return (x > y) - (x < y);
}

void detour_times(int n, int m, const int* u, const int* v, const int* w, long long* answer) {
    static long long d1[20005], dn[20005], best[20005];
    static int p1[20005], pn[20005], via1[20005], vian[20005], order1[20005], ordern[20005];
    static int path[20005], from[20005], to[20005], nxt[20005];
    static char on_path[30005];
    static Cand found[60005];
    for (int i = 0; i < m; i++) {
        start[u[i]]++;
        start[v[i]]++;
    }
    int total = 0;
    for (int x = 1; x <= n + 1; x++) {
        int d = start[x];
        start[x] = fill_at[x] = total;
        total += d;
    }
    for (int i = 0; i < m; i++) {
        to_node[fill_at[u[i]]] = v[i];
        to_edge[fill_at[u[i]]++] = i;
        to_node[fill_at[v[i]]] = u[i];
        to_edge[fill_at[v[i]]++] = i;
    }
    dijkstra(1, n, w, d1, p1, via1, order1);
    if (d1[n] < 0) {
        for (int i = 0; i < m; i++) answer[i] = -1;
        return;
    }
    dijkstra(n, n, w, dn, pn, vian, ordern);
    int steps = 0;
    for (int x = n; x != 1; x = p1[x]) steps++;
    for (int x = n, i = steps; i >= 0; i--, x = p1[x]) path[i] = x;
    for (int i = 1; i <= steps; i++) on_path[via1[path[i]]] = 1;
    for (int x = 1; x <= n; x++) from[x] = to[x] = -1;
    for (int i = 0; i <= steps; i++) from[path[i]] = to[path[i]] = i;
    for (int i = 0; i < n && order1[i]; i++)
        if (from[order1[i]] < 0) from[order1[i]] = from[p1[order1[i]]];
    for (int i = 0; i < n && ordern[i]; i++)
        if (to[ordern[i]] < 0) to[ordern[i]] = to[pn[ordern[i]]];
    int count_found = 0;
    for (int i = 0; i < m; i++) {
        int a = u[i], b = v[i];
        if (on_path[i] || d1[a] < 0) continue;
        for (int turn = 0; turn < 2; turn++) {
            if (from[a] < to[b]) found[count_found++] = (Cand){d1[a] + w[i] + dn[b], from[a], to[b]};
            int t = a;
            a = b;
            b = t;
        }
    }
    qsort(found, count_found, sizeof(Cand), by_value);
    for (int i = 0; i <= steps; i++) nxt[i] = i;
    for (int i = 0; i < steps; i++) best[i] = -1;
    for (int k = 0; k < count_found; k++) {
        int i = found[k].low;
        while (1) {
            while (nxt[i] != i) {
                nxt[i] = nxt[nxt[i]];
                i = nxt[i];
            }
            if (i >= found[k].high) break;
            best[i] = found[k].value;
            nxt[i] = i + 1;
        }
    }
    for (int i = 0; i < m; i++) answer[i] = d1[n];
    for (int i = 1; i <= steps; i++) answer[via1[path[i]]] = best[i - 1];
}

int main(void) {
    static int u[30005], v[30005], w[30005];
    static long long answer[30005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    detour_times(n, m, u, v, w, answer);
    for (int i = 0; i < m; i++) printf("%s%lld", i ? " " : "", answer[i]);
    printf("\n");
    return 0;
}
