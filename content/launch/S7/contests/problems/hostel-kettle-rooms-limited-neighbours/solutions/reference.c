#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? 1 : x > y ? -1 : 0;
}

long long cheapest_kettles(const int* c, int n, const int* from, const int* to, int k) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* other = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int size = 0;
    for (int i = 0; i < n - 1; i++) {
        other[size] = to[i];
        next[size] = head[from[i]];
        head[from[i]] = size++;
        other[size] = from[i];
        next[size] = head[to[i]];
        head[to[i]] = size++;
    }
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    order[0] = 1;
    int filled = 1;
    for (int i = 0; i < n; i++) {
        int v = order[i];
        for (int e = head[v]; e >= 0; e = next[e]) {
            int u = other[e];
            if (u != up[v]) {
                up[u] = v;
                order[filled++] = u;
            }
        }
    }
    long long* own = (long long*)calloc(n + 1, sizeof(long long));
    long long* spare = (long long*)calloc(n + 1, sizeof(long long));
    long long* child = (long long*)calloc(n + 1, sizeof(long long));
    long long* parent = (long long*)calloc(n + 1, sizeof(long long));
    long long* gains = (long long*)malloc(n * sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        long long rest = 0, extra = 1LL << 60;
        int count = 0;
        for (int e = head[v]; e >= 0; e = next[e]) {
            int u = other[e];
            if (u == up[v]) continue;
            long long alone = own[u] < child[u] ? own[u] : child[u];
            rest += alone;
            if (spare[u] - alone < extra) extra = spare[u] - alone;
            if (alone > parent[u]) gains[count++] = alone - parent[u];
        }
        qsort(gains, count, sizeof(long long), larger_first);
        long long kettle = c[v - 1] + rest;
        long long taken = 0, held = 0;
        for (int j = 0; j < count && j < k; j++) {
            taken += gains[j];
            if (j < k - 1) held += gains[j];
        }
        own[v] = kettle - taken;
        spare[v] = kettle - held;
        child[v] = rest + extra;
        parent[v] = rest;
    }
    return own[1] < child[1] ? own[1] : child[1];
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    int* from = (int*)malloc(n * sizeof(int));
    int* to = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%lld\n", cheapest_kettles(c, n, from, to, k));
    return 0;
}
