#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_saving(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a < b) - (a > b);
}
/* parent[i], toll[i], price[i] are for towns 2..n. Trip j goes from u[j] to v[j]. */
long long cheapest_tolls(int n, int k, const int* parent, const int* toll, const int* price, int q, const int* u, const int* v) {
    int* sz = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* mark = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) { sz[i] = 1; head[i] = 1; }
    for (int i = n; i >= 2; i--) {
        int p = parent[i];
        sz[p] += sz[i];
        if (heavy[p] == 0 || sz[i] > sz[heavy[p]]) heavy[p] = i;
    }
    for (int i = 2; i <= n; i++) head[i] = heavy[parent[i]] == i ? head[parent[i]] : i;
    for (int j = 0; j < q; j++) {
        int a = u[j], b = v[j];
        while (head[a] != head[b]) {
            if (head[a] > head[b]) a = parent[head[a]];
            else b = parent[head[b]];
        }
        mark[u[j]]++;
        mark[v[j]]++;
        mark[a < b ? a : b] -= 2;
    }
    long long total = 0;
    long long* savings = (long long*)calloc(n, sizeof(long long));
    for (int i = n; i >= 2; i--) {
        mark[parent[i]] += mark[i];
        long long pay = (long long)mark[i] * toll[i];
        total += pay;
        savings[i - 2] = pay > price[i] ? pay - price[i] : 0;
    }
    qsort(savings, n - 1, sizeof(long long), by_saving);
    for (int j = 0; j < k; j++) total -= savings[j];
    free(savings);
    free(sz); free(heavy); free(head); free(mark);
    return total;
}

int main(void) {
    int n, q, k;
    if (scanf("%d %d %d", &n, &q, &k) != 3) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* toll = (int*)calloc(n + 1, sizeof(int));
    int* price = (int*)calloc(n + 1, sizeof(int));
    int* u = (int*)malloc(q * sizeof(int));
    int* v = (int*)malloc(q * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d %d", &parent[i], &toll[i], &price[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &u[j], &v[j]);
    printf("%lld\n", cheapest_tolls(n, k, parent, toll, price, q, u, v));
    free(parent); free(toll); free(price); free(u); free(v);
    return 0;
}
