#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key; int v; } Item;
static Item heap_data[100000];
static int heap_len = 0;
static int head[20001], next_edge[40001], to[40001], cost[40001];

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

static void distances_from(int n, int start, long long* dist) {
    for (int i = 0; i <= n; i++) dist[i] = 1000000000000000000LL;
    dist[start] = 0;
    heap_push(0, start);
    while (heap_len > 0) {
        Item top = heap_pop();
        int x = top.v;
        if (top.key > dist[x]) continue;
        for (int e = head[x]; e >= 0; e = next_edge[e]) {
            if (top.key + cost[e] < dist[to[e]]) {
                dist[to[e]] = top.key + cost[e];
                heap_push(dist[to[e]], to[e]);
            }
        }
    }
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}

static int below(const long long* a, int size, long long x, int or_equal) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x || (or_equal && a[mid] == x)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* track i is track[3*i .. 3*i+2] = u, v, w. Writes one count for every value of asked into out. */
void places_after(int n, int m, const int* track, int q, const long long* asked, int* out) {
    static long long first[20001], last[20001], starts[40001], ends[40001], at[20001];
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = track[3 * (e / 2) + (e % 2)];
        to[e] = track[3 * (e / 2) + 1 - (e % 2)];
        cost[e] = track[3 * (e / 2) + 2];
        next_edge[e] = head[from];
        head[from] = e;
    }
    distances_from(n, 1, first);
    distances_from(n, n, last);
    long long total = first[n];
    for (int i = 0; i < q; i++) out[i] = 0;
    if (total >= 1000000000000000000LL) return;
    int kept = 0, villages = 0;
    for (int e = 0; e < 2 * m; e++) {
        int a = track[3 * (e / 2) + (e % 2)], b = to[e];
        if (first[a] + cost[e] + last[b] == total) {
            starts[kept] = first[a];
            ends[kept++] = first[a] + cost[e];
        }
    }
    for (int v = 1; v <= n; v++)
        if (first[v] + last[v] == total) at[villages++] = first[v];
    qsort(starts, kept, sizeof(long long), by_value);
    qsort(ends, kept, sizeof(long long), by_value);
    qsort(at, villages, sizeof(long long), by_value);
    for (int i = 0; i < q; i++) {
        long long x = asked[i];
        out[i] = below(starts, kept, x, 0) - below(ends, kept, x, 1) + below(at, villages, x, 1) - below(at, villages, x, 0);
    }
}

int main(void) {
    static int track[60001], out[20001];
    static long long asked[20001];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < 3 * m; i++) scanf("%d", &track[i]);
    for (int i = 0; i < q; i++) scanf("%lld", &asked[i]);
    places_after(n, m, track, q, asked, out);
    for (int i = 0; i < q; i++) printf("%d%c", out[i], i + 1 < q ? ' ' : '\n');
    return 0;
}
