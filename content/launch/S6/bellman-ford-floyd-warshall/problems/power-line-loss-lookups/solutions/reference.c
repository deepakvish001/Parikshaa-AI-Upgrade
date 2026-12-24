#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Line i joins u[i] and v[i] with loss w[i]; question k is (a[k], b[k]). Write each answer into out[k]. */
void loss_answers(int n, int m, const int* u, const int* v, const int* w, int q, const int* a, const int* b, long long* out) {
    static long long d[100][100];
    const long long INF = 1000000000000LL;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) d[i][j] = i == j ? 0 : INF;
    for (int i = 0; i < m; i++) {
        int x = u[i] - 1, y = v[i] - 1;
        if (w[i] < d[x][y]) d[x][y] = d[y][x] = w[i];
    }
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
    for (int k = 0; k < q; k++) out[k] = d[a[k] - 1][b[k] - 1] < INF ? d[a[k] - 1][b[k] - 1] : -1;
}

int main(void) {
    static int u[2000], v[2000], w[2000], a[10000], b[10000];
    static long long out[10000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &a[k], &b[k]);
    loss_answers(n, m, u, v, w, q, a, b, out);
    for (int k = 0; k < q; k++) printf("%lld\n", out[k]);
    return 0;
}
