#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write dark, broken, priced and the sum into out[0..3]. */
void grid_report(int n, int m, const int* u, const int* v, const int* w, long long* out) {
    const long long INF = 1LL << 60;
    long long low[501];
    int bad[501] = {0};
    for (int i = 0; i <= n; i++) low[i] = INF;
    low[1] = 0;
    for (int round = 1; round < n; round++)
        for (int i = 0; i < m; i++)
            if (low[u[i]] < INF && low[u[i]] + w[i] < low[v[i]]) low[v[i]] = low[u[i]] + w[i];
    for (int i = 0; i < m; i++)
        if (low[u[i]] < INF && low[u[i]] + w[i] < low[v[i]]) bad[v[i]] = 1;
    for (int changed = 1; changed;) {
        changed = 0;
        for (int i = 0; i < m; i++)
            if (bad[u[i]] && !bad[v[i]]) bad[v[i]] = changed = 1;
    }
    out[0] = out[2] = out[3] = 0;
    for (int x = 1; x <= n; x++) {
        if (low[x] >= INF) out[0]++;
        else if (!bad[x]) {
            out[2]++;
            out[3] += low[x];
        }
    }
    out[1] = n - out[0] - out[2];
}

int main(void) {
    static int u[2000], v[2000], w[2000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long r[4];
    grid_report(n, m, u, v, w, r);
    printf("%lld %lld %lld %lld\n", r[0], r[1], r[2], r[3]);
    return 0;
}
