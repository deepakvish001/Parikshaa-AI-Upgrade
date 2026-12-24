#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cost(const void* a, const void* b) {
    return ((const int*)a)[2] - ((const int*)b)[2];
}

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

/* roads[3*i..] are u, v, c. Returns the spread, or -1, and writes the total. */
long long even_plan(int n, int m, int* roads, long long* best_total) {
    *best_total = 0;
    if (n == 1) return 0;
    qsort(roads, m, 3 * sizeof(int), by_cost);
    long long best = -1;
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    for (int start = 0; start < m; start++) {
        int low = roads[3 * start + 2];
        if (start && roads[3 * start - 1] == low) continue;
        for (int i = 0; i <= n; i++) parent[i] = i;
        int left = n - 1;
        long long total = 0;
        for (int k = start; k < m; k++) {
            int c = roads[3 * k + 2];
            if (best >= 0 && c - low > best) break;
            int a = find_root(parent, roads[3 * k]), b = find_root(parent, roads[3 * k + 1]);
            if (a == b) continue;
            parent[a] = b;
            total += c;
            if (--left == 0) {
                long long spread = c - low;
                if (best < 0 || spread < best || (spread == best && total < *best_total)) {
                    best = spread;
                    *best_total = total;
                }
                break;
            }
        }
    }
    free(parent);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* roads = (int*)malloc((3 * m + 1) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &roads[i]);
    long long total;
    long long spread = even_plan(n, m, roads, &total);
    if (spread < 0) printf("-1\n");
    else printf("%lld %lld\n", spread, total);
    free(roads);
    return 0;
}
