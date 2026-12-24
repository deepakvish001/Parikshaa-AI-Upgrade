#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Flight i is u[i] -> v[i] for w[i]; question k is (a[k], b[k], t[k]). Write the answers into out. */
void pass_fares(int n, int m, const int* u, const int* v, const int* w, int q, const int* a, const int* b, const int* t, long long* out) {
    static long long d[200][200];
    const long long INF = 1000000000000LL;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) d[i][j] = i == j ? 0 : INF;
    for (int i = 0; i < m; i++)
        if (w[i] < d[u[i] - 1][v[i] - 1]) d[u[i] - 1][v[i] - 1] = w[i];
    static int first[201], next_q[50000];
    for (int level = 0; level <= n; level++) first[level] = -1;
    for (int k = 0; k < q; k++) {
        next_q[k] = first[t[k]];
        first[t[k]] = k;
    }
    for (int level = 0; level <= n; level++) {
        if (level > 0) {
            int c = level - 1;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    if (d[i][c] + d[c][j] < d[i][j]) d[i][j] = d[i][c] + d[c][j];
        }
        for (int k = first[level]; k >= 0; k = next_q[k]) {
            long long x = d[a[k] - 1][b[k] - 1];
            out[k] = x < INF ? x : -1;
        }
    }
}

int main(void) {
    static int u[5000], v[5000], w[5000], a[50000], b[50000], t[50000];
    static long long out[50000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &a[k], &b[k], &t[k]);
    pass_fares(n, m, u, v, w, q, a, b, t, out);
    for (int k = 0; k < q; k++) printf("%lld\n", out[k]);
    return 0;
}
