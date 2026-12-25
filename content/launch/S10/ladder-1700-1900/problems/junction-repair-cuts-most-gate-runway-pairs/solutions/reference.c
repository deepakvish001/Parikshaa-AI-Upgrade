#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Taxiway i joins a[i] and b[i]. Writes the most lost flight paths and returns the junction. */
int worst_junction(int n, const int* gates, const int* runways, int m, const int* a, const int* b, long long* lost_out) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int u = i % 2 == 0 ? a[i / 2] : b[i / 2];
        to[i] = i % 2 == 0 ? b[i / 2] : a[i / 2];
        next[i] = head[u];
        head[u] = i;
    }
    long long* g = calloc(n + 1, sizeof(long long));
    long long* r = calloc(n + 1, sizeof(long long));
    long long* apart_g = calloc(n + 1, sizeof(long long));
    long long* apart_r = calloc(n + 1, sizeof(long long));
    long long* apart = calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        g[i] = gates[i - 1];
        r[i] = runways[i - 1];
    }
    int* disc = calloc(n + 1, sizeof(int));
    int* low = calloc(n + 1, sizeof(int));
    int* par = calloc(n + 1, sizeof(int));
    int* st = malloc(n * sizeof(int));
    int* part = malloc(n * sizeof(int));
    long long best = 0;
    int who = 1, clock = 0;
    for (int root = 1; root <= n; root++) {
        if (disc[root]) continue;
        disc[root] = low[root] = ++clock;
        int top = 1, size = 1;
        st[0] = part[0] = root;
        while (top > 0) {
            int u = st[top - 1], e = head[u];
            if (e >= 0) {
                head[u] = next[e];
                int v = to[e];
                if (!disc[v]) {
                    disc[v] = low[v] = ++clock;
                    par[v] = u;
                    st[top++] = v;
                    part[size++] = v;
                } else if (disc[v] < low[u]) low[u] = disc[v];
                continue;
            }
            top--;
            int p = par[u];
            if (!p) continue;
            g[p] += g[u];
            r[p] += r[u];
            if (low[u] < low[p]) low[p] = low[u];
            if (low[u] >= disc[p]) {
                apart_g[p] += g[u];
                apart_r[p] += r[u];
                apart[p] += g[u] * r[u];
            }
        }
        for (int i = 0; i < size; i++) {
            int x = part[i];
            long long rest_g = g[root] - apart_g[x] - gates[x - 1];
            long long rest_r = r[root] - apart_r[x] - runways[x - 1];
            long long lost = g[root] * r[root] - apart[x] - rest_g * rest_r;
            if (lost > best || (lost == best && x < who)) {
                best = lost;
                who = x;
            }
        }
    }
    *lost_out = best;
    return who;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* gates = malloc(n * sizeof(int));
    int* runways = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &gates[i]);
    for (int i = 0; i < n; i++) scanf("%d", &runways[i]);
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    long long lost = 0;
    int junction = worst_junction(n, gates, runways, m, a, b, &lost);
    printf("%lld %d\n", lost, junction);
    return 0;
}
