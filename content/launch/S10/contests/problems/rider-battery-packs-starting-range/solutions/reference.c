#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int group_[40005], parent_[40005], height_[40005], depth_[40005];
static long long total_[40005], need_[40005], most_[16][40005];
static int up_[16][40005];

static int find_root(int x) {
    while (group_[x] != x) {
        group_[x] = group_[group_[x]];
        x = group_[x];
    }
    return x;
}

static int by_length(const void* a, const void* b) {
    int x = ((const int*)a)[2], y = ((const int*)b)[2];
    return (x > y) - (x < y);
}

/* roads[j] = {u, v, length}, queries[i] = {s, t}, zones 1..n. Writes one answer for each query into out. */
void min_ranges(int n, const long long* b, int m, int (*roads)[3], int q, int (*queries)[2], long long* out) {
    for (int i = 0; i < 2 * n; i++) group_[i] = parent_[i] = i;
    for (int i = 0; i < n; i++) total_[i] = b[i];
    qsort(roads, m, sizeof(*roads), by_length);
    int node = n;
    for (int j = 0; j < m; j++) {
        int x = find_root(roads[j][0] - 1), y = find_root(roads[j][1] - 1);
        if (x == y) continue;
        total_[node] = total_[x] + total_[y];
        height_[node] = roads[j][2];
        group_[x] = group_[y] = parent_[x] = parent_[y] = node;
        node++;
    }
    for (int x = node - 1; x >= 0; x--) {
        int p = parent_[x];
        if (p != x) {
            depth_[x] = depth_[p] + 1;
            need_[x] = height_[p] - total_[x] > 0 ? height_[p] - total_[x] : 0;
        }
        up_[0][x] = p;
        most_[0][x] = need_[x];
    }
    for (int k = 1; k < 16; k++)
        for (int x = 0; x < node; x++) {
            int mid = up_[k - 1][x];
            up_[k][x] = up_[k - 1][mid];
            most_[k][x] = most_[k - 1][x] > most_[k - 1][mid] ? most_[k - 1][x] : most_[k - 1][mid];
        }
    for (int i = 0; i < q; i++) {
        int x = queries[i][0] - 1, y = queries[i][1] - 1;
        long long best = 0;
        if (x != y && find_root(x) != find_root(y)) best = -1;
        else if (x != y) {
            for (int k = 15; k >= 0; k--) {
                if (depth_[x] - (1 << k) >= depth_[y]) {
                    if (most_[k][x] > best) best = most_[k][x];
                    x = up_[k][x];
                }
                if (depth_[y] - (1 << k) >= depth_[x]) y = up_[k][y];
            }
            for (int k = 15; k >= 0; k--)
                if (up_[k][x] != up_[k][y]) {
                    if (most_[k][x] > best) best = most_[k][x];
                    x = up_[k][x];
                    y = up_[k][y];
                }
            if (need_[x] > best) best = need_[x];
        }
        out[i] = best;
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long* b = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    int (*roads)[3] = malloc(sizeof(*roads) * m);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &roads[i][0], &roads[i][1], &roads[i][2]);
    int (*queries)[2] = malloc(sizeof(*queries) * q);
    for (int i = 0; i < q; i++) scanf("%d %d", &queries[i][0], &queries[i][1]);
    long long* out = malloc(sizeof(long long) * q);
    min_ranges(n, b, m, roads, q, queries, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
