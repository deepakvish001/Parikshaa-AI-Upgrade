#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    /* D is (n + 2) x (m + 2), stored flat: D[i][j] is d[i * W + j]. The spare row and
       column let D[r2 + 1][c2 + 1] exist when a carpet reaches the last row or column. */
    int W = m + 2;
    int *d = calloc((size_t)(n + 2) * (size_t)W, sizeof(int));
    for (int t = 0; t < k; t++) {
        int r1, c1, r2, c2, v;
        scanf("%d %d %d %d %d", &r1, &c1, &r2, &c2, &v);
        d[r1 * W + c1] += v;
        d[r1 * W + c2 + 1] -= v;
        d[(r2 + 1) * W + c1] -= v;
        d[(r2 + 1) * W + c2 + 1] += v;
    }
    char *out = malloc((size_t)n * (size_t)m * 11 + (size_t)n + 1);
    size_t len = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            d[i * W + j] += d[i * W + j - 1] + d[(i - 1) * W + j] - d[(i - 1) * W + j - 1];
            len += (size_t)sprintf(out + len, j > 1 ? " %d" : "%d", d[i * W + j]);
        }
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(d);
    return 0;
}
