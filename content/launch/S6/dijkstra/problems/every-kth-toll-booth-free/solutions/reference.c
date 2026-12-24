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

/* Highway i joins u[i] and v[i] with toll w[i]. Return the least money from city 1 to city n, or -1. */
long long cheapest_with_card(int n, int m, int k, const int* u, const int* v, const int* w) {
    Graph g = graph_new(n + 1, 2 * m);
    for (int i = 0; i < m; i++) {
        graph_add(&g, u[i], v[i], i);
        graph_add(&g, v[i], u[i], i);
    }
    int size = (n + 1) * k;
    long long* dist = (long long*)malloc(size * sizeof(long long));
    for (int i = 0; i < size; i++) dist[i] = -1;
    Heap heap = {0, 0, 0};
    dist[k] = 0;
    heap_push(&heap, 0, k);
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        int state = top.v;
        if (top.d > dist[state]) continue;
        int a = state / k, c = state % k;
        int step = (c + 1) % k;
        for (int e = g.head[a]; e >= 0; e = g.next[e]) {
            long long nd = c == k - 1 ? top.d : top.d + w[g.id[e]];
            int into = g.to[e] * k + step;
            if (dist[into] < 0 || nd < dist[into]) {
                dist[into] = nd;
                heap_push(&heap, nd, into);
            }
        }
    }
    long long best = -1;
    for (int c = 0; c < k; c++) {
        long long x = dist[n * k + c];
        if (x >= 0 && (best < 0 || x < best)) best = x;
    }
    return best;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", cheapest_with_card(n, m, k, u, v, w));
    return 0;
}
