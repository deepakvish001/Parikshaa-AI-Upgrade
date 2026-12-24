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

/* Street i joins u[i] and v[i], w[i] minutes. Write minute and point and return 1, or return 0. */
int handover(int n, int m, const int* u, const int* v, const int* w, int a, int b, int c, long long* minute, int* point) {
    Graph g = graph_new(n + 1, 2 * m);
    for (int i = 0; i < m; i++) {
        graph_add(&g, u[i], v[i], i);
        graph_add(&g, v[i], u[i], i);
    }
    long long* one = shortest(n + 1, &g, w, a);
    long long* two = shortest(n + 1, &g, w, b);
    long long* three = shortest(n + 1, &g, w, c);
    int found = 0;
    for (int x = 1; x <= n; x++) {
        if (one[x] < 0 || two[x] < 0 || three[x] < 0) continue;
        long long t = (one[x] > two[x] ? one[x] : two[x]) + three[x];
        if (!found || t < *minute) {
            found = 1;
            *minute = t;
            *point = x;
        }
    }
    return found;
}

int main(void) {
    int n, m, a, b, c;
    if (scanf("%d %d %d %d %d", &n, &m, &a, &b, &c) != 5) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long minute;
    int point;
    if (handover(n, m, u, v, w, a, b, c, &minute, &point)) printf("%lld %d\n", minute, point);
    else printf("-1\n");
    return 0;
}
