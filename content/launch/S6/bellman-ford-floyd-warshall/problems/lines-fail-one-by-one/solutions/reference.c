#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Line i is (u[i], v[i], w[i]). Write the report after failure t into cut[t] and total[t]. */
void storm_report(int n, int m, const int* u, const int* v, const int* w, int q, const int* failed, long long* cut, long long* total) {
    static long long d[150][150], a[150], b[150];
    static char down[2001];
    const long long INF = 1000000000000LL;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) d[i][j] = i == j ? 0 : INF;
    for (int t = 0; t < q; t++) down[failed[t]] = 1;
    for (int i = 0; i < m; i++) {
        int x = u[i] - 1, y = v[i] - 1;
        if (!down[i + 1] && x != y && w[i] < d[x][y]) d[x][y] = d[y][x] = w[i];
    }
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
    for (int t = q - 1; t >= 0; t--) {
        cut[t] = total[t] = 0;
        for (int x = 0; x < n; x++)
            for (int y = x + 1; y < n; y++) {
                if (d[x][y] >= INF) cut[t]++;
                else total[t] += d[x][y];
            }
        int e = failed[t] - 1;
        for (int x = 0; x < n; x++) a[x] = d[u[e] - 1][x], b[x] = d[v[e] - 1][x];
        for (int x = 0; x < n; x++)
            for (int y = 0; y < n; y++) {
                if (a[x] + w[e] + b[y] < d[x][y]) d[x][y] = a[x] + w[e] + b[y];
                if (b[x] + w[e] + a[y] < d[x][y]) d[x][y] = b[x] + w[e] + a[y];
            }
    }
}

int main(void) {
    static int u[2000], v[2000], w[2000], failed[300];
    static long long cut[300], total[300];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int t = 0; t < q; t++) scanf("%d", &failed[t]);
    storm_report(n, m, u, v, w, q, failed, cut, total);
    for (int t = 0; t < q; t++) printf("%lld %lld\n", cut[t], total[t]);
    return 0;
}
