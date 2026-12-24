#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* player b[j] may follow a[j]. Writes the k-th chain into chain and returns its length, or 0. */
int kth_chain(int n, long long k, int m, const int* a, const int* b, int* chain) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* fill = (int*)malloc((n + 2) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < m; i++) start[a[i] + 1]++;
    for (int u = 1; u <= n; u++) start[u + 1] += start[u];
    for (int u = 0; u <= n + 1; u++) fill[u] = start[u];
    for (int i = 0; i < m; i++) to[fill[a[i]]++] = b[i];
    ways[n] = 1;
    for (int u = n - 1; u >= 1; u--) {
        qsort(to + start[u], start[u + 1] - start[u], sizeof(int), by_value);
        for (int e = start[u]; e < start[u + 1]; e++) {
            long long sum = ways[u] + ways[to[e]];
            ways[u] = sum < k ? sum : k;
        }
    }
    int size = 0;
    if (ways[1] >= k) {
        chain[size++] = 1;
        while (chain[size - 1] != n) {
            int u = chain[size - 1];
            for (int e = start[u]; e < start[u + 1]; e++) {
                int v = to[e];
                if (k <= ways[v]) {
                    chain[size++] = v;
                    break;
                }
                k -= ways[v];
            }
        }
    }
    free(start);
    free(fill);
    free(to);
    free(ways);
    return size;
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* chain = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int size = kth_chain(n, k, m, a, b, chain);
    if (size == 0) printf("-1");
    for (int i = 0; i < size; i++) printf(i ? " %d" : "%d", chain[i]);
    printf("\n");
    free(a);
    free(b);
    free(chain);
    return 0;
}
