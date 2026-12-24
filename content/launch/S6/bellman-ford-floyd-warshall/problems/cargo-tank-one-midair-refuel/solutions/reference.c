#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Leg i is u[i] -> v[i] of length w[i]; trip k is (a[k], b[k]). Write the answers into out. */
void smallest_tanks(int n, int m, const int* u, const int* v, const int* w, int q, const int* a, const int* b, long long* out) {
    static long long d[150][150];
    const long long INF = 1000000000000LL;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) d[i][j] = i == j ? 0 : INF;
    for (int i = 0; i < m; i++)
        if (w[i] < d[u[i] - 1][v[i] - 1]) d[u[i] - 1][v[i] - 1] = w[i];
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                long long through = d[i][k] > d[k][j] ? d[i][k] : d[k][j];
                if (through < d[i][j]) d[i][j] = through;
            }
    for (int t = 0; t < q; t++) {
        long long best = a[t] == b[t] ? 0 : INF;
        for (int i = 0; i < m; i++) {
            long long x = d[a[t] - 1][u[i] - 1], y = d[v[i] - 1][b[t] - 1];
            long long need = x > y ? x : y;
            if (need < best) best = need;
        }
        out[t] = best < INF ? best : -1;
    }
}

int main(void) {
    static int u[2000], v[2000], w[2000], a[1000], b[1000];
    static long long out[1000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &a[k], &b[k]);
    smallest_tanks(n, m, u, v, w, q, a, b, out);
    for (int k = 0; k < q; k++) printf("%lld\n", out[k]);
    return 0;
}
