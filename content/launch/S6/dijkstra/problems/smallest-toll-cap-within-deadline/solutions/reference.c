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

static int on_time(int n, const Graph* g, const int* t, const int* toll, long long limit, int level) {
    long long* dist = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) dist[i] = -1;
    Heap heap = {0, 0, 0};
    dist[1] = 0;
    heap_push(&heap, 0, 1);
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        int u = top.v;
        if (top.d > dist[u]) continue;
        for (int e = g->head[u]; e >= 0; e = g->next[e]) {
            int v = g->to[e], i = g->id[e];
            long long nd = top.d + t[i];
            if (toll[i] <= level && (dist[v] < 0 || nd < dist[v])) {
                dist[v] = nd;
                heap_push(&heap, nd, v);
            }
        }
    }
    int answer = dist[n] >= 0 && dist[n] <= limit;
    free(dist);
    free(heap.a);
    return answer;
}

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Road i joins u[i] and v[i] with driving time t[i] and toll[i]. Return the smallest level, or -1. */
int smallest_pass(int n, long long limit, int m, const int* u, const int* v, const int* t, const int* toll) {
    Graph g = graph_new(n + 1, 2 * m);
    int* sorted = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) {
        graph_add(&g, u[i], v[i], i);
        graph_add(&g, v[i], u[i], i);
        sorted[i] = toll[i];
    }
    qsort(sorted, m, sizeof(int), by_value);
    if (!on_time(n, &g, t, toll, limit, sorted[m - 1])) return -1;
    int low = 0, high = m - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (on_time(n, &g, t, toll, limit, sorted[mid])) high = mid;
        else low = mid + 1;
    }
    return sorted[low];
}

int main(void) {
    int n, m;
    long long limit;
    if (scanf("%d %d %lld", &n, &m, &limit) != 3) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* t = (int*)malloc(m * sizeof(int));
    int* toll = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &t[i], &toll[i]);
    printf("%d\n", smallest_pass(n, limit, m, u, v, t, toll));
    return 0;
}
