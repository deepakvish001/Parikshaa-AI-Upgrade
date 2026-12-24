#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cost(const void* x, const void* y) {
    long long a = (*(const long long* const*)x)[2], b = (*(const long long* const*)y)[2];
    return (a > b) - (a < b);
}
/* Road i is r[4*i..4*i+3] = u, v, w, s. Returns the amount and writes the road number. */
long long best_plan(int n, int m, const long long* r, int* pick) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    long long* above = (long long*)calloc(n + 1, sizeof(long long));
    const long long** order = (const long long**)malloc((m + 1) * sizeof(long long*));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = 0; i < m; i++) order[i] = r + 4 * i;
    qsort(order, m, sizeof(long long*), by_cost);
    long long total = 0;
    int joined = 0;
    for (int i = 0; i < m; i++) {
        int a = (int)order[i][0], b = (int)order[i][1];
        while (parent[a] != a) a = parent[a];
        while (parent[b] != b) b = parent[b];
        if (a == b) continue;
        if (size[a] > size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        parent[a] = b;
        above[a] = order[i][2];
        size[b] += size[a];
        total += order[i][2];
        joined++;
    }
    *pick = 0;
    long long best = joined == n - 1 ? total : -1;
    for (int j = 0; j < m && joined == n - 1; j++) {
        int u = (int)r[4 * j], v = (int)r[4 * j + 1];
        long long high = 0;
        while (u != v) {
            if (parent[u] == u || (parent[v] != v && above[v] < above[u])) {
                if (above[v] > high) high = above[v];
                v = parent[v];
            } else {
                if (above[u] > high) high = above[u];
                u = parent[u];
            }
        }
        long long value = total + r[4 * j + 2] - high - r[4 * j + 3];
        if (value < best) {
            best = value;
            *pick = j + 1;
        }
    }
    free(parent);
    free(size);
    free(above);
    free(order);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* r = (long long*)malloc((4 * m + 1) * sizeof(long long));
    for (int i = 0; i < 4 * m; i++) scanf("%lld", &r[i]);
    int pick;
    long long amount = best_plan(n, m, r, &pick);
    printf("%lld %d\n", amount, pick);
    return 0;
}
