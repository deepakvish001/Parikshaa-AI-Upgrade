#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int depth[50005], up[17][50005];

static int meet(int a, int b) {
    if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
    for (int k = 0; k < 17; k++)
        if ((depth[a] - depth[b]) >> k & 1) a = up[k][a];
    if (a == b) return a;
    for (int k = 16; k >= 0; k--)
        if (up[k][a] != up[k][b]) { a = up[k][a]; b = up[k][b]; }
    return up[0][a];
}

/* parent[i], length[i] describe the line above pole i (i = 2..n). route has m poles. */
long long common_cable_sum(int n, const int* parent, const int* length, int m, const int* route) {
    static long long far[50005], values[50005], widths[50005];
    far[1] = 0;
    depth[1] = 0;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[parent[i]] + 1;
        far[i] = far[parent[i]] + length[i];
        up[0][i] = parent[i];
    }
    for (int k = 1; k < 17; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    long long total = 0, running = 0;
    for (int j = 0; j < m; j++) total += far[route[j]];
    int size = 0;
    for (int j = 1; j < m; j++) {
        long long value = far[meet(route[j - 1], route[j])], width = 1;
        while (size > 0 && values[size - 1] >= value) {
            size--;
            running -= values[size] * widths[size];
            width += widths[size];
        }
        values[size] = value;
        widths[size++] = width;
        running += value * width;
        total += running;
    }
    return total;
}

int main(void) {
    static int parent[50005], length[50005], route[50005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    for (int j = 0; j < m; j++) scanf("%d", &route[j]);
    printf("%lld\n", common_cable_sum(n, parent, length, m, route));
    return 0;
}
