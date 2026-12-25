#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[10005], nxt[60005], to[60005], len_of[60005], cap_of[60005];
typedef struct { long long d; int at; } Item;
static Item heap[70005];
static int heap_size;

static void push_item(long long d, int at) {
    int i = heap_size++;
    while (i && heap[(i - 1) / 2].d > d) { heap[i] = heap[(i - 1) / 2]; i = (i - 1) / 2; }
    heap[i].d = d;
    heap[i].at = at;
}

static Item pop_item(void) {
    Item top = heap[0], last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap[c + 1].d < heap[c].d) c++;
        if (heap[c].d >= last.d) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

static void far_all(int n, int x, long long* dist) {
    for (int i = 0; i <= n; i++) dist[i] = 1000000000000000000LL;
    dist[1] = 0;
    heap_size = 0;
    push_item(0, 1);
    while (heap_size) {
        Item top = pop_item();
        if (top.d > dist[top.at]) continue;
        for (int e = head[top.at]; e; e = nxt[e])
            if (cap_of[e] >= x && top.d + len_of[e] < dist[to[e]]) {
                dist[to[e]] = top.d + len_of[e];
                push_item(dist[to[e]], to[e]);
            }
    }
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* lane j joins u[j] and v[j], takes len[j] minutes and bears cap[j] */
int largest_load(int n, int m, int s, int k, long long T, const int* shops, const int* u, const int* v, const int* len, const int* cap) {
    static long long out[10005], back[10005], costs[10005], values[30005];
    int edges = 0;
    for (int j = 0; j < m; j++) {
        for (int side = 0; side < 2; side++) {
            int a = side ? v[j] : u[j], b = side ? u[j] : v[j];
            edges++;
            to[edges] = b;
            len_of[edges] = len[j];
            cap_of[edges] = cap[j];
            nxt[edges] = head[a];
            head[a] = edges;
        }
        values[j] = cap[j];
    }
    qsort(values, m, sizeof(long long), by_value);
    far_all(n, 1, back);
    int low = 0, high = m;
    while (low < high) {
        int mid = low + (high - low) / 2;
        far_all(n, (int)values[mid], out);
        int found = 0;
        for (int i = 0; i < s; i++)
            if (out[shops[i]] < 1000000000000000000LL) costs[found++] = out[shops[i]] + back[shops[i]];
        qsort(costs, found, sizeof(long long), by_value);
        long long walk = 0;
        for (int i = 0; i < found && i < k; i++) walk += costs[i];
        if (found >= k && walk <= T) low = mid + 1;
        else high = mid;
    }
    return low ? (int)values[low - 1] : -1;
}

int main(void) {
    int n, m, s, k;
    long long T;
    if (scanf("%d %d %d %d %lld", &n, &m, &s, &k, &T) != 5) return 0;
    static int shops[10005], u[30005], v[30005], len[30005], cap[30005];
    for (int i = 0; i < s; i++) scanf("%d", &shops[i]);
    for (int j = 0; j < m; j++) scanf("%d %d %d %d", &u[j], &v[j], &len[j], &cap[j]);
    printf("%d\n", largest_load(n, m, s, k, T, shops, u, v, len, cap));
    return 0;
}
