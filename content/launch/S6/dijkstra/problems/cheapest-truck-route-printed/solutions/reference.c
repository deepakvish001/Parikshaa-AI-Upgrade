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

/* Road i joins u[i] and v[i] with toll w[i]. Fill answer with total, 1, ..., n and return its length (0 if no route). */
int route_sheet(int n, int m, const int* u, const int* v, const int* w, long long* answer) {
    Graph g = graph_new(n + 1, 2 * m);
    for (int i = 0; i < m; i++) {
        graph_add(&g, u[i], v[i], i);
        graph_add(&g, v[i], u[i], i);
    }
    long long* dist = (long long*)malloc((n + 1) * sizeof(long long));
    int* hops = (int*)calloc(n + 1, sizeof(int));
    int* came = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) dist[i] = -1;
    Heap heap = {0, 0, 0};
    dist[1] = 0;
    heap_push(&heap, 0, 1);
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        int a = top.v;
        if (top.d > dist[a]) continue;
        for (int e = g.head[a]; e >= 0; e = g.next[e]) {
            int b = g.to[e];
            long long nd = top.d + w[g.id[e]];
            if (dist[b] < 0 || nd < dist[b]) {
                dist[b] = nd;
                hops[b] = hops[a] + 1;
                came[b] = a;
                heap_push(&heap, nd, b);
            } else if (nd == dist[b] && (hops[a] + 1 < hops[b] || (hops[a] + 1 == hops[b] && a < came[b]))) {
                hops[b] = hops[a] + 1;
                came[b] = a;
            }
        }
    }
    if (dist[n] < 0) return 0;
    int length = hops[n] + 2;
    answer[0] = dist[n];
    for (int at = n, i = length - 1; i >= 1; i--, at = came[at]) answer[i] = at;
    return length;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long* answer = (long long*)malloc((n + 2) * sizeof(long long));
    int length = route_sheet(n, m, u, v, w, answer);
    if (length == 0) {
        printf("-1\n");
        return 0;
    }
    printf("%lld\n", answer[0]);
    for (int i = 1; i < length; i++) printf("%lld ", answer[i]);
    printf("\n");
    return 0;
}
