#include <stdlib.h>

typedef struct { long long key; int node; } Item;

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* road i joins a[i] and b[i] and takes w[i]. Returns the guaranteed time, or -1. */
long long guaranteed_time(int n, int m, int closures, const int* a, const int* b, const int* w) {
    const long long none = 1000000000000000000LL;
    int* head = malloc((n + 1) * sizeof(int));
    int* degree = calloc(n + 1, sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* len = malloc((2 * m + 1) * sizeof(int));
    Item* heap = malloc((2 * m + 2) * sizeof(Item));
    long long* layers = malloc((size_t)(closures + 1) * (n + 1) * sizeof(long long));
    long long* floor_of = malloc((n + 1) * sizeof(long long));
    long long* choices = malloc((2 * m + 1) * sizeof(long long));
    int edges = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[edges] = b[i]; len[edges] = w[i]; nxt[edges] = head[a[i]]; head[a[i]] = edges++;
        to[edges] = a[i]; len[edges] = w[i]; nxt[edges] = head[b[i]]; head[b[i]] = edges++;
        degree[a[i]]++;
        degree[b[i]]++;
    }
    for (int k = 0; k <= closures; k++) {
        long long* value = layers + (size_t)k * (n + 1);
        for (int u = 0; u <= n; u++) floor_of[u] = 0, value[u] = none;
        for (int u = 1; u < n; u++) {
            if (degree[u] <= k) {
                floor_of[u] = none;
                continue;
            }
            for (int j = 1; j <= k; j++) {
                int count = 0;
                for (int e = head[u]; e >= 0; e = nxt[e]) choices[count++] = len[e] + layers[(size_t)(k - j) * (n + 1) + to[e]];
                qsort(choices, count, sizeof(long long), by_value);
                if (choices[j] > floor_of[u]) floor_of[u] = choices[j];
            }
        }
        int size = 0;
        value[n] = 0;
        heap[size++] = (Item){0, n};
        while (size) {
            Item top = heap[0], last = heap[--size];
            int i = 0;
            while (2 * i + 1 < size) {
                int c = 2 * i + 1;
                if (c + 1 < size && heap[c + 1].key < heap[c].key) c++;
                if (heap[c].key >= last.key) break;
                heap[i] = heap[c];
                i = c;
            }
            heap[i] = last;
            int v = top.node;
            if (top.key != value[v]) continue;
            for (int e = head[v]; e >= 0; e = nxt[e]) {
                int u = to[e];
                long long time = top.key + len[e];
                if (floor_of[u] > time) time = floor_of[u];
                if (time >= value[u]) continue;
                value[u] = time;
                int j = size++;
                while (j && time < heap[(j - 1) / 2].key) {
                    heap[j] = heap[(j - 1) / 2];
                    j = (j - 1) / 2;
                }
                heap[j] = (Item){time, u};
            }
        }
    }
    long long answer = layers[(size_t)closures * (n + 1) + 1];
    return answer < none ? answer : -1;
}

int main(void) {
    int n, m, closures;
    if (scanf("%d %d %d", &n, &m, &closures) != 3) return 0;
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    int* w = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    printf("%lld\n", guaranteed_time(n, m, closures, a, b, w));
    return 0;
}
