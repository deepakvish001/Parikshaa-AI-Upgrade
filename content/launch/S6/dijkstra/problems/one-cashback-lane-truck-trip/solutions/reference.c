#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long d; int v; } Item;
typedef struct { Item* a; int size, cap; } Heap;
typedef struct { int *head, *next, *to, *id; int count; } Graph;

static void heap_push(Heap* h, long long d, int v) {
    if (h->size == h->cap) {
        h->cap = h->cap * 2 + 16;
        h->a = (Item*)realloc(h->a, h->cap * sizeof(Item));
    }
    int i = h->size++;
    while (i > 0 && h->a[(i - 1) / 2].d > d) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i].d = d;
    h->a[i].v = v;
}

static Item heap_pop(Heap* h) {
    Item top = h->a[0], last = h->a[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {
        int c = 2 * i + 1;
        if (c + 1 < h->size && h->a[c + 1].d < h->a[c].d) c++;
        if (h->a[c].d >= last.d) break;
        h->a[i] = h->a[c];
        i = c;
    }
    if (h->size > 0) h->a[i] = last;
    return top;
}

static Graph graph_new(int nodes, int arcs) {
    Graph g;
    g.head = (int*)malloc(nodes * sizeof(int));
    g.next = (int*)malloc((arcs + 1) * sizeof(int));
    g.to = (int*)malloc((arcs + 1) * sizeof(int));
    g.id = (int*)malloc((arcs + 1) * sizeof(int));
    g.count = 0;
    for (int i = 0; i < nodes; i++) g.head[i] = -1;
    return g;
}

static void graph_add(Graph* g, int u, int v, int id) {
    g->to[g->count] = v;
    g->id[g->count] = id;
    g->next[g->count] = g->head[u];
    g->head[u] = g->count++;
}

static long long* shortest(int nodes, const Graph* g, const int* w, int source) {
    long long* dist = (long long*)malloc(nodes * sizeof(long long));
    for (int i = 0; i < nodes; i++) dist[i] = -1;
    Heap heap = {0, 0, 0};
    dist[source] = 0;
    heap_push(&heap, 0, source);
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        int u = top.v;
        if (top.d > dist[u]) continue;
        for (int e = g->head[u]; e >= 0; e = g->next[e]) {
            int v = g->to[e];
            long long nd = top.d + w[g->id[e]];
            if (dist[v] < 0 || nd < dist[v]) {
                dist[v] = nd;
                heap_push(&heap, nd, v);
            }
        }
    }
    free(heap.a);
    return dist;
}

/* Highway i: u[i] to v[i], toll w[i]. Lane j: a[j] to b[j], cashback c[j]. Write the cost and return 1, or return 0. */
int cashback_trip(int n, int m, const int* u, const int* v, const int* w,
                  int q, const int* a, const int* b, const int* c, long long* cost) {
    Graph graph = graph_new(n + 1, m), back = graph_new(n + 1, m);
    for (int i = 0; i < m; i++) {
        graph_add(&graph, u[i], v[i], i);
        graph_add(&back, v[i], u[i], i);
    }
    long long* start = shortest(n + 1, &graph, w, 1);
    long long* finish = shortest(n + 1, &back, w, n);
    int found = start[n] >= 0;
    long long best = start[n];
    for (int j = 0; j < q; j++) {
        if (start[a[j]] < 0 || finish[b[j]] < 0) continue;
        long long x = start[a[j]] - c[j] + finish[b[j]];
        if (!found || x < best) {
            best = x;
            found = 1;
        }
    }
    *cost = best;
    return found;
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    int* a = (int*)malloc((q + 1) * sizeof(int));
    int* b = (int*)malloc((q + 1) * sizeof(int));
    int* c = (int*)malloc((q + 1) * sizeof(int));
    for (int j = 0; j < q; j++) scanf("%d %d %d", &a[j], &b[j], &c[j]);
    long long cost;
    if (cashback_trip(n, m, u, v, w, q, a, b, c, &cost)) printf("%lld\n", cost);
    else printf("IMPOSSIBLE\n");
    return 0;
}
