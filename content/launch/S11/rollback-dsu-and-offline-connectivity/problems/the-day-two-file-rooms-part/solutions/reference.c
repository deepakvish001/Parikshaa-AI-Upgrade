#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Door i+1 joins du[i] and dv[i]; pair j is (x[j], y[j]); write answer[j]. */
void part_days(int n, int d, int m, const int* du, const int* dv, int k, const int* x, const int* y, int* answer) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* stamp = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
        stamp[i] = d + 1;
    }
    for (int i = m; i >= 1; i--) {
        int u = du[i - 1], v = dv[i - 1];
        while (parent[u] != u) u = parent[u];
        while (parent[v] != v) v = parent[v];
        if (u == v) continue;
        if (size[u] < size[v]) {
            int t = u;
            u = v;
            v = t;
        }
        parent[v] = u;
        size[u] += size[v];
        stamp[v] = i < d + 1 ? i : d + 1;
    }
    for (int q = 0; q < k; q++) {
        int a = x[q], b = y[q], best = d + 1;
        while (a != b) {
            if (size[a] > size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            if (parent[a] == a) {
                best = 0;
                break;
            }
            if (stamp[a] < best) best = stamp[a];
            a = parent[a];
        }
        answer[q] = best == d + 1 ? -1 : best;
    }
    free(parent);
    free(size);
    free(stamp);
}

int main(void) {
    int n, m, d, k;
    if (scanf("%d %d %d %d", &n, &m, &d, &k) != 4) return 0;
    int* du = (int*)malloc((m + 1) * sizeof(int));
    int* dv = (int*)malloc((m + 1) * sizeof(int));
    int* x = (int*)malloc(k * sizeof(int));
    int* y = (int*)malloc(k * sizeof(int));
    int* answer = (int*)calloc(k, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &du[i], &dv[i]);
    for (int i = 0; i < k; i++) scanf("%d %d", &x[i], &y[i]);
    part_days(n, d, m, du, dv, k, x, y, answer);
    for (int i = 0; i < k; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
