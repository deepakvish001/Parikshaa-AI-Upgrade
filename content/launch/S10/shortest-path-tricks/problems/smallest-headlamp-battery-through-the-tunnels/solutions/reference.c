#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key; int v; } Item;
static Item heap_data[20000];
static int heap_len = 0;
static long long rows[202][202], values[202 * 202];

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

static int reaches(long long battery, int count, int goal, long long limit) {
    long long best[202];
    int done[202] = {0};
    for (int i = 0; i < count; i++) best[i] = limit + 1;
    best[0] = 0;
    for (;;) {
        int x = -1;
        for (int i = 0; i < count; i++)
            if (!done[i] && (x < 0 || best[i] < best[x])) x = i;
        if (x < 0 || best[x] > limit) return 0;
        if (x == goal) return 1;
        done[x] = 1;
        for (int y = 0; y < count; y++) {
            long long step = rows[x][y];
            if (!done[y] && step <= battery && best[x] + step < best[y]) best[y] = best[x] + step;
        }
    }
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}

/* tunnel i is tunnel[3*i .. 3*i+2] = u, v, len. Returns the smallest B, or -1. */
long long smallest_battery(int n, int k, const int* rooms, int m, const int* tunnel, long long limit) {
    static int head[2001], next_edge[6001], used[2001], stops[202];
    static long long dist[2001];
    for (int i = 0; i <= n; i++) { head[i] = -1; used[i] = 0; }
    for (int e = 0; e < 2 * m; e++) {
        int from = tunnel[3 * (e / 2) + (e % 2)];
        next_edge[e] = head[from];
        head[from] = e;
    }
    int count = 0;
    stops[count++] = 1;
    used[1] = 1;
    if (!used[n]) { used[n] = 1; stops[count++] = n; }
    for (int i = 0; i < k; i++)
        if (!used[rooms[i]]) { used[rooms[i]] = 1; stops[count++] = rooms[i]; }
    int goal = n == 1 ? 0 : 1, kept = 0;
    for (int i = 0; i < count; i++) {
        for (int x = 0; x <= n; x++) dist[x] = limit + 1;
        dist[stops[i]] = 0;
        heap_push(0, stops[i]);
        while (heap_len > 0) {
            Item top = heap_pop();
            int x = top.v;
            if (top.key > dist[x]) continue;
            for (int e = head[x]; e >= 0; e = next_edge[e]) {
                int y = tunnel[3 * (e / 2) + 1 - (e % 2)];
                long long d = top.key + tunnel[3 * (e / 2) + 2];
                if (d < dist[y]) {
                    dist[y] = d;
                    heap_push(d, y);
                }
            }
        }
        for (int j = 0; j < count; j++) {
            rows[i][j] = dist[stops[j]];
            if (rows[i][j] <= limit) values[kept++] = rows[i][j];
        }
    }
    qsort(values, kept, sizeof(long long), by_value);
    if (!reaches(values[kept - 1], count, goal, limit)) return -1;
    int lo = 0, hi = kept - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (reaches(values[mid], count, goal, limit)) hi = mid;
        else lo = mid + 1;
    }
    return values[lo];
}

int main(void) {
    static int rooms[201], tunnel[9001];
    int n, m, k;
    long long limit;
    if (scanf("%d %d %lld %d", &n, &m, &limit, &k) != 4) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &rooms[i]);
    for (int i = 0; i < 3 * m; i++) scanf("%d", &tunnel[i]);
    printf("%lld\n", smallest_battery(n, k, rooms, m, tunnel, limit));
    return 0;
}
