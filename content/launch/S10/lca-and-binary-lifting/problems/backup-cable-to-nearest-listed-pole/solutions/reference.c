#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOG 16
static int jump[LOG][40001];
static int depth[40001], order_of[40001], where_of[40001];
static char listed[40001];

typedef struct {
    long long d1, d2;
    int s1, s2;
} Two;

static void offer(Two* t, long long d, int s) {
    if (s == 0) return;
    if (s == t->s1) {
        if (d < t->d1) t->d1 = d;
    } else if (d < t->d1) {
        t->d2 = t->d1; t->s2 = t->s1;
        t->d1 = d; t->s1 = s;
    } else if (d < t->d2) {
        t->d2 = d; t->s2 = s;
    }
}

static int meet(int x, int y) {
    if (depth[x] < depth[y]) {
        int t = x;
        x = y;
        y = t;
    }
    int steps = depth[x] - depth[y];
    for (int k = 0; k < LOG; k++)
        if (steps >> k & 1) x = jump[k][x];
    if (x == y) return x;
    for (int k = LOG - 1; k >= 0; k--) {
        if (jump[k][x] != jump[k][y]) {
            x = jump[k][x];
            y = jump[k][y];
        }
    }
    return jump[0][x];
}

static int by_order(const void* x, const void* y) {
    return order_of[*(const int*)x] - order_of[*(const int*)y];
}

/* List t holds pole[start[t]] .. pole[start[t + 1] - 1]. Write one total per list into totals. */
void backup_cable(int n, const int* parent, const int* length, int m, const int* start, const int* pole, long long* totals) {
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* slot = (int*)calloc(n + 1, sizeof(int));
    long long* dist = (long long*)calloc(n + 1, sizeof(long long));
    int* nodes = (int*)calloc(2 * n + 80001, sizeof(int));
    int* up = (int*)calloc(2 * n + 80001, sizeof(int));
    Two* near = (Two*)calloc(2 * n + 80001, sizeof(Two));
    for (int v = 1; v <= n; v++) {
        size[v] = 1;
        slot[v] = 1;
        for (int k = 0; k < LOG; k++) jump[k][v] = 1;
    }
    for (int v = n; v >= 2; v--) size[parent[v]] += size[v];
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        depth[v] = depth[p] + 1;
        dist[v] = dist[p] + length[v];
        order_of[v] = slot[p];
        slot[p] += size[v];
        slot[v] = order_of[v] + 1;
        jump[0][v] = p;
    }
    for (int k = 1; k < LOG; k++)
        for (int v = 1; v <= n; v++) jump[k][v] = jump[k - 1][jump[k - 1][v]];
    for (int t = 0; t < m; t++) {
        int k = start[t + 1] - start[t];
        const int* poles = pole + start[t];
        for (int i = 0; i < k; i++) nodes[i] = poles[i];
        qsort(nodes, k, sizeof(int), by_order);
        for (int i = 0; i + 1 < k; i++) nodes[k + i] = meet(nodes[i], nodes[i + 1]);
        int total_nodes = 2 * k - 1;
        qsort(nodes, total_nodes, sizeof(int), by_order);
        int count = 0;
        for (int i = 0; i < total_nodes; i++)
            if (count == 0 || nodes[count - 1] != nodes[i]) nodes[count++] = nodes[i];
        for (int i = 0; i < k; i++) listed[poles[i]] = 1;
        for (int i = 0; i < count; i++) {
            int v = nodes[i];
            where_of[v] = i;
            near[i].d1 = near[i].d2 = 1LL << 60;
            near[i].s1 = near[i].s2 = 0;
            if (listed[v]) offer(&near[i], 0, v);
            if (i) up[i] = where_of[meet(nodes[i - 1], v)];
        }
        for (int i = count - 1; i > 0; i--) {
            int p = up[i];
            long long gap = dist[nodes[i]] - dist[nodes[p]];
            offer(&near[p], near[i].d1 + gap, near[i].s1);
            offer(&near[p], near[i].d2 + gap, near[i].s2);
        }
        for (int i = 1; i < count; i++) {
            int p = up[i];
            long long gap = dist[nodes[i]] - dist[nodes[p]];
            offer(&near[i], near[p].d1 + gap, near[p].s1);
            offer(&near[i], near[p].d2 + gap, near[p].s2);
        }
        long long total = 0;
        for (int i = 0; i < k; i++) {
            total += near[where_of[poles[i]]].d2;
            listed[poles[i]] = 0;
        }
        totals[t] = total;
    }
    free(size); free(slot); free(dist); free(nodes); free(up); free(near);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* length = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    int* start = (int*)calloc(m + 1, sizeof(int));
    int* pole = (int*)calloc(40001, sizeof(int));
    for (int t = 0; t < m; t++) {
        int k;
        scanf("%d", &k);
        start[t + 1] = start[t] + k;
        for (int i = start[t]; i < start[t + 1]; i++) scanf("%d", &pole[i]);
    }
    long long* totals = (long long*)calloc(m, sizeof(long long));
    backup_cable(n, parent, length, m, start, pole, totals);
    for (int t = 0; t < m; t++) printf("%lld\n", totals[t]);
    free(parent); free(length); free(start); free(pole); free(totals);
    return 0;
}
