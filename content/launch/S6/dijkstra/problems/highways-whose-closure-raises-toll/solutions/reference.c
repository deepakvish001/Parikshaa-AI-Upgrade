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

typedef struct { long long start, end; int number; } Stretch;

static int by_start(const void* a, const void* b) {
    long long x = ((const Stretch*)a)->start, y = ((const Stretch*)b)->start;
    return (x > y) - (x < y);
}

static int by_number(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Highway i joins u[i] and v[i] with toll w[i]. Write the numbers (from 1) into found and return how many. */
int critical_highways(int n, int m, const int* u, const int* v, const int* w, int* found) {
    Graph g = graph_new(n + 1, 2 * m);
    for (int i = 0; i < m; i++) {
        graph_add(&g, u[i], v[i], i);
        graph_add(&g, v[i], u[i], i);
    }
    long long* first = shortest(n + 1, &g, w, 1);
    long long* last = shortest(n + 1, &g, w, n);
    long long goal = first[n];
    int count = 0;
    if (goal < 0) return 0;
    Stretch* s = (Stretch*)malloc(2 * m * sizeof(Stretch));
    int size = 0;
    for (int i = 0; i < m; i++) {
        for (int side = 0; side < 2; side++) {
            int a = side ? v[i] : u[i], b = side ? u[i] : v[i];
            if (first[a] >= 0 && first[a] + w[i] + last[b] == goal) {
                s[size].start = first[a];
                s[size].end = first[a] + w[i];
                s[size++].number = i + 1;
            }
        }
    }
    qsort(s, size, sizeof(Stretch), by_start);
    long long covered = 0;
    for (int j = 0; j < size; j++) {
        if (covered <= s[j].start && (j + 1 == size || s[j + 1].start >= s[j].end)) found[count++] = s[j].number;
        if (s[j].end > covered) covered = s[j].end;
    }
    qsort(found, count, sizeof(int), by_number);
    return count;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* w = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    int* found = (int*)malloc(m * sizeof(int));
    int count = critical_highways(n, m, u, v, w, found);
    printf("%d\n", count);
    if (count > 0) {
        for (int i = 0; i < count; i++) printf("%d ", found[i]);
        printf("\n");
    }
    return 0;
}
