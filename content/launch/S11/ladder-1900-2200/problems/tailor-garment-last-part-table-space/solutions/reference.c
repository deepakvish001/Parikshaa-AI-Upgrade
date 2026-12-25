#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Side {
    long long gap, peak, keep;
    int from;
} Side;
static int by_gap(const void* x, const void* y) {
    long long a = ((const Side*)x)->gap, b = ((const Side*)y)->gap;
    return a < b ? -1 : a > b;
}
static long long larger(long long a, long long b) { return a > b ? a : b; }
/* edges has 2 * (n - 1) numbers. Returns the part and writes the size. */
int best_last_part(int n, const int* w, const int* g, const int* edges, long long* size) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* to = (int*)malloc((2 * n) * sizeof(int));
    for (int i = 0; i < 2 * (n - 1); i++) start[edges[i] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    int* fill = (int*)malloc((n + 2) * sizeof(int));
    memcpy(fill, start, (n + 2) * sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        int a = edges[2 * i], b = edges[2 * i + 1];
        to[fill[a]++] = b;
        to[fill[b]++] = a;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int tail = 1;
    order[0] = 1;
    for (int i = 0; i < tail; i++) {
        int v = order[i];
        for (int e = start[v]; e < start[v + 1]; e++) {
            int u = to[e];
            if (u != parent[v]) {
                parent[u] = v;
                order[tail++] = u;
            }
        }
    }
    Side* in = (Side*)malloc((2 * n) * sizeof(Side));
    int* used = (int*)calloc(n + 1, sizeof(int));
    for (int i = n - 1; i > 0; i--) {
        int v = order[i];
        Side* items = in + start[v];
        qsort(items, used[v], sizeof(Side), by_gap);
        long long held = 0, top = 0;
        for (int j = 0; j < used[v]; j++) {
            top = larger(top, held + items[j].peak);
            held += items[j].keep;
        }
        top = larger(top, held + w[v - 1]);
        int p = parent[v];
        Side s = {g[v - 1] - top, top, g[v - 1], v};
        in[start[p] + used[p]++] = s;
    }
    long long best = 0x7fffffffffffffffLL;
    int part = 0;
    long long* before = (long long*)malloc((n + 1) * sizeof(long long));
    long long* after = (long long*)malloc((n + 1) * sizeof(long long));
    long long* starts = (long long*)malloc((n + 1) * sizeof(long long));
    for (int at = 0; at < n; at++) {
        int v = order[at];
        Side* items = in + start[v];
        int k = used[v];
        qsort(items, k, sizeof(Side), by_gap);
        long long held = 0;
        before[0] = 0;
        for (int i = 0; i < k; i++) {
            starts[i] = held + items[i].peak;
            before[i + 1] = larger(before[i], starts[i]);
            held += items[i].keep;
        }
        after[k] = 0;
        for (int i = k - 1; i >= 0; i--) after[i] = larger(after[i + 1], starts[i]);
        long long whole = larger(before[k], held + w[v - 1]);
        if (whole < best || (whole == best && v < part)) {
            best = whole;
            part = v;
        }
        for (int i = 0; i < k; i++) {  // viz: root
            int child = items[i].from;
            if (child == parent[v]) continue;
            long long value = larger(larger(before[i], after[i + 1] - items[i].keep), held - items[i].keep + w[v - 1]);
            Side s = {g[v - 1] - value, value, g[v - 1], v};
            in[start[child] + used[child]++] = s;
        }
    }
    free(start); free(to); free(fill); free(parent); free(order); free(in); free(used);
    free(before); free(after); free(starts);
    *size = best;
    return part;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* g = (int*)malloc(n * sizeof(int));
    int* edges = (int*)malloc((2 * n) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &w[i], &g[i]);
    for (int i = 0; i < 2 * (n - 1); i++) scanf("%d", &edges[i]);
    long long size;
    int part = best_last_part(n, w, g, edges, &size);
    printf("%lld %d\n", size, part);
    free(w); free(g); free(edges);
    return 0;
}
