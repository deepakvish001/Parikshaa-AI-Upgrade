#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_rating(const void* p, const void* r) {
    int a = ((const int*)p)[2], b = ((const int*)r)[2];
    return a < b ? -1 : a > b;
}
static int find_root(int* root, int x) {
    while (root[x] != x) x = root[x] = root[root[x]];
    return x;
}
/* cables[i] = {u, v, w}, asks[i] = {a, c}. Writes one level or -1 for each ask. */
void first_levels(int n, const int* b, int m, int cables[][3], int q, int asks[][2], int* answers) {
    static int root[40005], parent[40005], level[40005], best[40005], depth[40005], top[40005], up[16][40005];
    static long long total[40005];
    for (int i = 0; i < n; i++) {
        root[i] = i;
        parent[i] = -1;
        level[i] = 0;
        total[i] = b[i];
    }
    qsort(cables, m, sizeof(cables[0]), by_rating);
    int size = n;
    for (int i = 0; i < m; i++) {
        int x = find_root(root, cables[i][0] - 1), y = find_root(root, cables[i][1] - 1);
        if (x != y) {
            int node = size++;
            root[node] = node;
            parent[node] = -1;
            level[node] = cables[i][2];
            total[node] = total[x] + total[y];
            root[x] = root[y] = node;
            parent[x] = parent[y] = node;
        }
    }
    for (int node = size - 1; node >= 0; node--) {
        int above = parent[node];
        best[node] = -1;
        depth[node] = 0;
        if (above < 0) {
            top[node] = node;
        } else {
            top[node] = top[above];
            depth[node] = depth[above] + 1;
            best[node] = best[above];
        }
        if (total[node] >= 0 && (above < 0 || level[above] > level[node])) best[node] = level[node];
        up[0][node] = above < 0 ? node : above;
        for (int j = 1; j < 16; j++) up[j][node] = up[j - 1][up[j - 1][node]];
    }
    for (int i = 0; i < q; i++) {
        int x = asks[i][0] - 1, y = asks[i][1] - 1;
        if (top[x] != top[y]) {
            answers[i] = -1;
            continue;
        }
        if (depth[x] < depth[y]) {
            int t = x;
            x = y;
            y = t;
        }
        for (int j = 15; j >= 0; j--)
            if (depth[x] - (1 << j) >= depth[y]) x = up[j][x];
        if (x != y) {
            for (int j = 15; j >= 0; j--)
                if (up[j][x] != up[j][y]) {
                    x = up[j][x];
                    y = up[j][y];
                }
            x = parent[x];
        }
        answers[i] = best[x];
    }
}

int main(void) {
    int n, m, q;
    static int b[20005], cables[20005][3], asks[20005][2], answers[20005];
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &cables[i][0], &cables[i][1], &cables[i][2]);
    for (int i = 0; i < q; i++) scanf("%d %d", &asks[i][0], &asks[i][1]);
    first_levels(n, b, m, cables, q, asks, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
