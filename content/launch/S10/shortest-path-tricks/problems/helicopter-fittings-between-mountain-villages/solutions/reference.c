#include <limits.h>

typedef struct { long long key; int node; } Item;

static void reach(long long* far, Item* heap, int* size, int node, long long time) {
    if (time >= far[node]) return;
    far[node] = time;
    int j = (*size)++;
    while (j && time < heap[(j - 1) / 2].key) {
        heap[j] = heap[(j - 1) / 2];
        j = (j - 1) / 2;
    }
    heap[j] = (Item){time, node};
}

/* need[0] is village 1. path i joins a[i] and b[i] and takes w[i]. Returns the fewest minutes. */
long long rescue_time(int n, int m, int bits, int fare, const int* price, const int* need, const int* a, const int* b, const int* w) {
    int sets = 1 << bits, total = n + sets;
    int* head = malloc(n * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* len = malloc((2 * m + 1) * sizeof(int));
    int* first = malloc(sets * sizeof(int));
    int* after = malloc(n * sizeof(int));
    long long* far = malloc(total * sizeof(long long));
    Item* heap = malloc((2 * m + 2 * n + sets * (bits + 1) + 5) * sizeof(Item));
    int edges = 0, size = 0;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int s = 0; s < sets; s++) first[s] = -1;
    for (int i = 0; i < n; i++) after[i] = first[need[i]], first[need[i]] = i;
    for (int i = 0; i < total; i++) far[i] = LLONG_MAX;
    for (int i = 0; i < m; i++) {
        to[edges] = b[i] - 1; len[edges] = w[i]; nxt[edges] = head[a[i] - 1]; head[a[i] - 1] = edges++;
        to[edges] = a[i] - 1; len[edges] = w[i]; nxt[edges] = head[b[i] - 1]; head[b[i] - 1] = edges++;
    }
    reach(far, heap, &size, 0, 0);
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
        long long d = top.key;
        int x = top.node;
        if (d != far[x]) continue;
        if (x == n - 1) return d;
        if (x < n) {
            reach(far, heap, &size, n + need[x], d + fare);
            for (int e = head[x]; e >= 0; e = nxt[e]) reach(far, heap, &size, to[e], d + len[e]);
        } else {
            int s = x - n;
            for (int v = first[s]; v >= 0; v = after[v]) reach(far, heap, &size, v, d);
            for (int k = 0; k < bits; k++) reach(far, heap, &size, n + (s ^ (1 << k)), (s >> k & 1) ? d : d + price[k]);
        }
    }
    return -1;
}

int main(void) {
    int n, m, bits, fare;
    if (scanf("%d %d %d %d", &n, &m, &bits, &fare) != 4) return 0;
    int* price = malloc(bits * sizeof(int));
    int* need = malloc(n * sizeof(int));
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    int* w = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < bits; i++) scanf("%d", &price[i]);
    for (int i = 0; i < n; i++) scanf("%d", &need[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    printf("%lld\n", rescue_time(n, m, bits, fare, price, need, a, b, w));
    return 0;
}
