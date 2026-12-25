#include <limits.h>
typedef struct {
    long long d;
    int x;
} Item;

static Item heap[500000];
static int heapSize = 0;

static void heap_push(long long d, int x) {
    int i = heapSize++;
    while (i > 0 && heap[(i - 1) / 2].d > d) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].d = d;
    heap[i].x = x;
}

static Item heap_pop(void) {
    Item top = heap[0], last = heap[--heapSize];
    int i = 0;
    while (2 * i + 1 < heapSize) {
        int c = 2 * i + 1;
        if (c + 1 < heapSize && heap[c + 1].d < heap[c].d) c++;
        if (heap[c].d >= last.d) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

static int by_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int find_key(const long long* keys, int total, long long key) {
    int lo = 0, hi = total - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static int head[100000], nxt[400000], to[400000], cost[400000], links = 0;

static void add_link(int a, int b, int w) {
    to[links] = b;
    cost[links] = w;
    nxt[links] = head[a];
    head[a] = links++;
}
/* Street j joins u[j] and v[j], needs gear g[j] and takes t[j] seconds. */
long long fastest_ride(int n, int m, const int* u, const int* v, const int* g, const int* t) {
    const long long base = 200000;
    static long long keys[100000], best[100000];
    for (int j = 0; j < m; j++) {
        keys[2 * j] = u[j] * base + g[j];
        keys[2 * j + 1] = v[j] * base + g[j];
    }
    qsort(keys, 2 * m, sizeof(long long), by_key);
    int total = 0;
    for (int i = 0; i < 2 * m; i++)
        if (total == 0 || keys[total - 1] != keys[i]) keys[total++] = keys[i];
    for (int i = 0; i < total; i++) head[i] = -1;
    for (int j = 0; j < m; j++) {
        int a = find_key(keys, total, u[j] * base + g[j]);
        int b = find_key(keys, total, v[j] * base + g[j]);
        add_link(a, b, t[j]);
        add_link(b, a, t[j]);
    }
    for (int i = 1; i < total; i++) {
        if (keys[i] / base != keys[i - 1] / base) continue;
        int w = (int)(keys[i] - keys[i - 1]);
        add_link(i, i - 1, w);
        add_link(i - 1, i, w);
    }
    for (int i = 0; i < total; i++) {
        best[i] = LLONG_MAX;
        if (keys[i] / base == 1) {
            best[i] = 0;
            heap_push(0, i);
        }
    }
    while (heapSize > 0) {
        Item top = heap_pop();
        if (top.d > best[top.x]) continue;
        if (keys[top.x] / base == n) return top.d;
        for (int e = head[top.x]; e >= 0; e = nxt[e]) {
            int y = to[e];
            if (top.d + cost[e] < best[y]) {
                best[y] = top.d + cost[e];
                heap_push(best[y], y);
            }
        }
    }
    return -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int u[40000], v[40000], g[40000], t[40000];
    for (int j = 0; j < m; j++) scanf("%d %d %d %d", &u[j], &v[j], &g[j], &t[j]);
    printf("%lld\n", fastest_ride(n, m, u, v, g, t));
    return 0;
}
