#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int lt[30005], rt[30005], rk[30005], key[30005];

static int merge(int a, int b) {
    if (a == 0) return b;
    if (b == 0) return a;
    if (key[b] < key[a]) { int t = a; a = b; b = t; }
    rt[a] = merge(rt[a], b);
    if (rk[lt[a]] < rk[rt[a]]) { int t = lt[a]; lt[a] = rt[a]; rt[a] = t; }
    rk[a] = rk[rt[a]] + 1;
    return a;
}

/* parent[v] for v = 2..n, cap[v] for v = 1..n; start, stop, size have m entries. */
long long most_camels(int n, const int* parent, const int* cap, int m, const int* start, const int* stop, const int* size) {
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* root = (int*)calloc(n + 1, sizeof(int));
    int* alive = (int*)calloc(m + 1, sizeof(int));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* ended = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
    rk[0] = -1;
    for (int i = 1; i <= m; i++) {
        int s = start[i - 1], e = stop[i - 1];
        key[i] = depth[e];
        alive[i] = size[i - 1];
        root[s] = merge(root[s], i);
        total[s] += alive[i];
        ended[e] += alive[i];
    }
    for (int v = n; v >= 1; v--) {
        long long over = total[v] - cap[v];
        while (over > 0) {
            int i = root[v];
            int home = over < alive[i] ? (int)over : alive[i];
            alive[i] -= home;
            ended[stop[i - 1]] -= home;
            over -= home;
            if (alive[i] == 0) root[v] = merge(lt[i], rt[i]);
        }
        if (v == 1) break;
        total[parent[v]] += (total[v] < cap[v] ? total[v] : cap[v]) - ended[v];
        root[parent[v]] = merge(root[parent[v]], root[v]);
    }
    long long answer = 0;
    for (int i = 1; i <= m; i++) answer += alive[i];
    free(depth); free(root); free(alive); free(total); free(ended);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* cap = (int*)calloc(n + 1, sizeof(int));
    int* start = (int*)calloc(m, sizeof(int));
    int* stop = (int*)calloc(m, sizeof(int));
    int* size = (int*)calloc(m, sizeof(int));
    for (int v = 2; v <= n; v++) scanf("%d", &parent[v]);
    for (int v = 1; v <= n; v++) scanf("%d", &cap[v]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &start[i], &stop[i], &size[i]);
    printf("%lld\n", most_camels(n, parent, cap, m, start, stop, size));
    free(parent); free(cap); free(start); free(stop); free(size);
    return 0;
}
