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

/* price[1..n] are pump prices, road i joins u[i] and v[i] and uses w[i] litres. Return the least money, or -1. */
long long full_tank_trip(int n, int cap, const int* price, int m, const int* u, const int* v, const int* w) {
    Graph g = graph_new(n + 1, 2 * m);
    for (int i = 0; i < m; i++) {
        graph_add(&g, u[i], v[i], i);
        graph_add(&g, v[i], u[i], i);
    }
    int size = cap + 1, total = (n + 1) * (cap + 1);
    long long* money = (long long*)malloc(total * sizeof(long long));
    for (int i = 0; i < total; i++) money[i] = -1;
    Heap heap = {0, 0, 0};
    money[size] = 0;
    heap_push(&heap, 0, size);
    while (heap.size > 0) {
        Item top = heap_pop(&heap);
        long long d = top.d;
        int state = top.v;
        if (d > money[state]) continue;
        int a = state / size, f = state % size;
        if (a == n) return d;
        if (f < cap) {
            long long nd = d + (long long)price[a] * (cap - f);
            int into = a * size + cap;
            if (money[into] < 0 || nd < money[into]) {
                money[into] = nd;
                heap_push(&heap, nd, into);
            }
        }
        for (int e = g.head[a]; e >= 0; e = g.next[e]) {
            int len = w[g.id[e]];
            if (len > f) continue;
            int into = g.to[e] * size + f - len;
            if (money[into] < 0 || d < money[into]) {
                money[into] = d;
                heap_push(&heap, d, into);
            }
        }
    }
    return -1;
}

int main(void) {
    int n, m, cap;
    if (scanf("%d %d %d", &n, &m, &cap) != 3) return 0;
    int* price = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &price[i]);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", full_tank_trip(n, cap, price, m, u, v, w));
    return 0;
}
