#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Taxiway i joins a[i] and b[i]. Writes the worst number of stranded planes and returns the junction. */
int spare_runway(int n, const long long* plane, int m, const int* a, const int* b, int r, const int* runways, long long* worst) {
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
    long long* total = calloc(n + 1, sizeof(long long));
    long long* deep = calloc(n + 1, sizeof(long long));
    long long* one = calloc(n + 1, sizeof(long long));
    long long* two = calloc(n + 1, sizeof(long long));
    long long* out = calloc(n + 1, sizeof(long long));
    int* have = calloc(n + 1, sizeof(int));
    int* disc = calloc(n + 1, sizeof(int));
    int* low = calloc(n + 1, sizeof(int));
    int* par = calloc(n + 1, sizeof(int));
    int* via = calloc(n + 1, sizeof(int));
    int* order = calloc(n, sizeof(int));
    int* st = calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) total[i] = plane[i - 1];
    for (int i = 0; i < r; i++) have[runways[i]] = 1;
    int root = runways[0], seen = 1, top = 1;
    order[0] = st[0] = root;
    disc[root] = low[root] = 1;
    via[root] = -5;
    while (top > 0) {
        int u = st[top - 1], i = head[u];
        if (i >= 0) {
            head[u] = next[i];
            if (i / 2 == via[u]) continue;
            int v = to[i];
            if (!disc[v]) {
                order[seen++] = v;
                disc[v] = low[v] = seen;
                par[v] = u;
                via[v] = i / 2;
                st[top++] = v;
            } else if (disc[v] < low[u]) low[u] = disc[v];
        } else {
            top--;
            if (par[u] && low[u] < low[par[u]]) low[par[u]] = low[u];
        }
    }
    for (int i = n - 1; i >= 1; i--) {
        int u = order[i], p = par[u];
        total[p] += total[u];
        have[p] += have[u];
        long long value = low[u] > disc[p] && !have[u] ? total[u] : 0;
        deep[u] = value > one[u] ? value : one[u];
        if (deep[u] > one[p]) {
            two[p] = one[p];
            one[p] = deep[u];
        } else if (deep[u] > two[p]) two[p] = deep[u];
    }
    for (int i = 1; i < n; i++) {
        int u = order[i], p = par[u];
        long long side = deep[u] == one[p] ? two[p] : one[p];
        out[u] = out[p] > side ? out[p] : side;
    }
    int best = 0;
    for (int u = 1; u <= n; u++) {
        long long w = out[u] > one[u] ? out[u] : one[u];
        if (best == 0 || w < *worst) {
            *worst = w;
            best = u;
        }
    }
    return best;
}

int main(void) {
    int n, m, r;
    if (scanf("%d %d %d", &n, &m, &r) != 3) return 0;
    long long* plane = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &plane[i]);
    int* runways = malloc(r * sizeof(int));
    for (int i = 0; i < r; i++) scanf("%d", &runways[i]);
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    long long worst = 0;
    int junction = spare_runway(n, plane, m, a, b, r, runways, &worst);
    printf("%lld %d\n", worst, junction);
    return 0;
}
