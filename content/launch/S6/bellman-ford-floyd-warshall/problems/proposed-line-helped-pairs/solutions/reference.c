#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Lines are (u[i], v[i], w[i]); proposal k is (a[k], b[k], c[k]). Write each count into out[k]. */
void helped_pairs(int n, int m, const int* u, const int* v, const int* w, int q, const int* a, const int* b, const int* c, int* out) {
    static long long d[100][100];
    const long long INF = 1000000000000LL;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) d[i][j] = i == j ? 0 : INF;
    for (int i = 0; i < m; i++) {
        int x = u[i] - 1, y = v[i] - 1;
        if (x != y && w[i] < d[x][y]) d[x][y] = d[y][x] = w[i];
    }
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
    for (int k = 0; k < q; k++) {
        int s = a[k] - 1, t = b[k] - 1;
        out[k] = 0;
        for (int x = 0; x < n; x++)
            for (int y = x + 1; y < n; y++)
                if (d[x][s] + c[k] + d[t][y] < d[x][y] || d[x][t] + c[k] + d[s][y] < d[x][y]) out[k]++;
    }
}

int main(void) {
    static int u[2000], v[2000], w[2000], a[300], b[300], c[300], out[300];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &a[k], &b[k], &c[k]);
    helped_pairs(n, m, u, v, w, q, a, b, c, out);
    for (int k = 0; k < q; k++) printf("%d\n", out[k]);
    return 0;
}
