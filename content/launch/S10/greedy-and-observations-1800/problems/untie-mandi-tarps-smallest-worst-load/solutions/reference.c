#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long load;
    int stall;
} Item;

static void push(Item* heap, int* size, Item x) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].load > x.load) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = x;
}

static Item pop(Item* heap, int* size) {
    Item top = heap[0];
    Item x = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1].load < heap[c].load) c++;
        if (heap[c].load >= x.load) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = x;
    return top;
}

/* Stalls are 1..n, h[i - 1] is stall i; sheet j joins u[j] and v[j] and weighs w[j]. */
long long worst_load(int n, const long long* h, int m, const int* u, const int* v, const int* w) {
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* heavy = (int*)malloc((2 * m + 1) * sizeof(int));
    long long* load = (long long*)calloc(n + 1, sizeof(long long));
    int edges = 0;
    for (int i = 0; i <= n; i++) first[i] = -1;
    for (int i = 1; i <= n; i++) load[i] = h[i - 1];
    for (int j = 0; j < m; j++) {
        to[edges] = v[j];
        heavy[edges] = w[j];
        next[edges] = first[u[j]];
        first[u[j]] = edges++;
        to[edges] = u[j];
        heavy[edges] = w[j];
        next[edges] = first[v[j]];
        first[v[j]] = edges++;
        load[u[j]] += w[j];
        load[v[j]] += w[j];
    }
    Item* heap = (Item*)malloc((n + 2 * m + 1) * sizeof(Item));
    char* closed = (char*)calloc(n + 1, 1);
    int size = 0;
    for (int i = 1; i <= n; i++) push(heap, &size, (Item){load[i], i});
    long long worst = 0;
    while (size > 0) {
        Item top = pop(heap, &size);
        int i = top.stall;
        if (closed[i]) continue;
        closed[i] = 1;
        if (top.load > worst) worst = top.load;
        for (int e = first[i]; e >= 0; e = next[e]) {
            int j = to[e];
            if (closed[j]) continue;
            load[j] -= heavy[e];
            push(heap, &size, (Item){load[j], j});
        }
    }
    free(first);
    free(next);
    free(to);
    free(heavy);
    free(load);
    free(heap);
    free(closed);
    return worst;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* h = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d %d", &u[j], &v[j], &w[j]);
    printf("%lld\n", worst_load(n, h, m, u, v, w));
    free(h);
    free(u);
    free(v);
    free(w);
    return 0;
}
