#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key;
    int id;
} Item;

static Item heap[400005];
static int heap_size = 0;

static void push(long long key, int id) {
    int i = heap_size++;
    while (i > 0 && heap[(i - 1) / 2].key > key) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].key = key;
    heap[i].id = id;
}

static Item pop(void) {
    Item top = heap[0], last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int child = 2 * i + 1;
        if (child + 1 < heap_size && heap[child + 1].key < heap[child].key) child++;
        if (heap[child].key >= last.key) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
    return top;
}

static int root(int* jump, int x) {
    while (jump[x] != x) {
        jump[x] = jump[jump[x]];
        x = jump[x];
    }
    return x;
}

static int by_key(const void* p, const void* q) {
    long long a = ((const Item*)p)->key, b = ((const Item*)q)->key;
    return a < b ? -1 : a > b;
}

/* Road i joins u[i] and v[i] and takes w[i]. Returns the guaranteed time, or -1. */
long long worst_case_time(int n, int m, const int* u, const int* v, const int* w) {
    const long long INF = 1000000000000000000LL;
    static int head[50001], next[200000], up[50001], used[50001], depth[50001], jump[50001];
    static long long dist[50001], detour[50001], value[50001];
    static char in_tree[100000];
    static Item outside[100000];
    for (int x = 0; x <= n; x++) head[x] = -1, used[x] = -1, jump[x] = x, dist[x] = detour[x] = value[x] = INF;
    for (int i = 0; i < m; i++) {
        next[2 * i] = head[u[i]], head[u[i]] = 2 * i;
        next[2 * i + 1] = head[v[i]], head[v[i]] = 2 * i + 1;
    }
    dist[n] = 0;
    push(0, n);
    while (heap_size) {
        Item top = pop();
        int x = top.id;
        if (top.key > dist[x]) continue;
        if (x != n) depth[x] = depth[up[x]] + 1;
        for (int e = head[x]; e >= 0; e = next[e]) {
            int i = e / 2, y = e & 1 ? u[i] : v[i];
            if (top.key + w[i] < dist[y]) {
                dist[y] = top.key + w[i];
                up[y] = x;
                used[y] = i;
                push(dist[y], y);
            }
        }
    }
    for (int x = 1; x <= n; x++)
        if (used[x] >= 0) in_tree[used[x]] = 1;
    int count = 0;
    for (int i = 0; i < m; i++)
        if (!in_tree[i] && dist[u[i]] < INF) outside[count].key = dist[u[i]] + w[i] + dist[v[i]], outside[count++].id = i;
    qsort(outside, count, sizeof(Item), by_key);
    for (int k = 0; k < count; k++) {
        int i = outside[k].id;
        int a = root(jump, u[i]), b = root(jump, v[i]);
        while (a != b) {
            if (depth[a] < depth[b]) {
                int swap = a;
                a = b;
                b = swap;
            }
            detour[a] = outside[k].key - dist[a];
            jump[a] = up[a];
            a = root(jump, a);
        }
    }
    value[n] = 0;
    push(0, n);
    while (heap_size) {
        Item top = pop();
        int x = top.id;
        if (top.key > value[x]) continue;
        for (int e = head[x]; e >= 0; e = next[e]) {
            int i = e / 2, y = e & 1 ? u[i] : v[i];
            long long cost = top.key + w[i];
            if (detour[y] > cost) cost = detour[y];
            if (cost < value[y]) {
                value[y] = cost;
                push(cost, y);
            }
        }
    }
    return value[1] < INF ? value[1] : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int u[100000], v[100000], w[100000];
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", worst_case_time(n, m, u, v, w));
    return 0;
}
