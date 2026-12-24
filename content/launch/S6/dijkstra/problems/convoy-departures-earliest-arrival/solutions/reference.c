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

/* Highway i is u[i] to v[i] with ride t[i]; convoys leave at f[i], f[i] + p[i], ... Return the earliest minute, or -1. */
long long earliest_arrival(int n, int m, const int* u, const int* v, const int* t, const int* f, const int* p) {
    Graph g = graph_new(n + 1, m);
    for (int i = 0; i < m; i++) graph_add(&g, u[i], v[i], i);
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) best[i] = -1;
    Heap heap = {0, 0, 0};
    best[1] = 0;
    heap_push(&heap, 0, 1);
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        long long now = top.d;
        int a = top.v;
        if (now > best[a]) continue;
        for (int e = g.head[a]; e >= 0; e = g.next[e]) {
            int b = g.to[e], i = g.id[e];
            long long leave = now <= f[i] ? f[i] : f[i] + (now - f[i] + p[i] - 1) / p[i] * p[i];
            long long arrive = leave + t[i];
            if (best[b] < 0 || arrive < best[b]) {
                best[b] = arrive;
                heap_push(&heap, arrive, b);
            }
        }
    }
    return best[n];
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* t = (int*)malloc((m + 1) * sizeof(int));
    int* f = (int*)malloc((m + 1) * sizeof(int));
    int* p = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d %d", &u[i], &v[i], &t[i], &f[i], &p[i]);
    printf("%lld\n", earliest_arrival(n, m, u, v, t, f, p));
    return 0;
}
