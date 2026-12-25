#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key; int v; } Item;
static Item heap_data[200000];
static int heap_len = 0;
static int head[20001], next_edge[60001], to[60001], cost[60001];

static void heap_push(long long key, int v) {
    int i = heap_len++;
    while (i > 0 && heap_data[(i - 1) / 2].key > key) {
        heap_data[i] = heap_data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_data[i].key = key;
    heap_data[i].v = v;
}

static Item heap_pop(void) {
    Item top = heap_data[0], last = heap_data[--heap_len];
    int i = 0;
    while (2 * i + 1 < heap_len) {
        int c = 2 * i + 1;
        if (c + 1 < heap_len && heap_data[c + 1].key < heap_data[c].key) c++;
        if (heap_data[c].key >= last.key) break;
        heap_data[i] = heap_data[c];
        i = c;
    }
    heap_data[i] = last;
    return top;
}

static void climb(int n, int start, const int* height, long long* dist) {
    for (int i = 0; i <= n; i++) dist[i] = 1000000000000000000LL;
    dist[start] = 0;
    heap_push(0, start);
    while (heap_len > 0) {
        Item top = heap_pop();
        int x = top.v;
        if (top.key > dist[x]) continue;
        for (int e = head[x]; e >= 0; e = next_edge[e]) {
            int y = to[e];
            if (height[y] >= height[x] && top.key + cost[e] < dist[y]) {
                dist[y] = top.key + cost[e];
                heap_push(dist[y], y);
            }
        }
    }
}

/* path i is path[3*i .. 3*i+2] = u, v, len. Returns the summit height (or -1) and writes the length. */
long long best_view(int n, const int* height, int m, const int* path, long long limit, long long* length) {
    static long long first[20001], second[20001];
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = path[3 * (e / 2) + (e % 2)];
        to[e] = path[3 * (e / 2) + 1 - (e % 2)];
        cost[e] = path[3 * (e / 2) + 2];
        next_edge[e] = head[from];
        head[from] = e;
    }
    climb(n, 1, height, first);
    climb(n, n, height, second);
    long long high = -1;
    *length = -1;
    for (int x = 1; x <= n; x++) {
        long long total = first[x] + second[x];
        if (total <= limit && (height[x] > high || (height[x] == high && total < *length))) {
            high = height[x];
            *length = total;
        }
    }
    return high;
}

int main(void) {
    static int height[20001], path[90001];
    int n, m;
    long long limit, length;
    if (scanf("%d %d %lld", &n, &m, &limit) != 3) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &height[i]);
    for (int i = 0; i < 3 * m; i++) scanf("%d", &path[i]);
    long long high = best_view(n, height, m, path, limit, &length);
    if (high < 0) printf("-1\n");
    else printf("%lld %lld\n", high, length);
    return 0;
}
