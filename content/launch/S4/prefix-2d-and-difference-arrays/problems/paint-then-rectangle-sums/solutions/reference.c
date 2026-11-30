#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, k, q;
    if (scanf("%d %d %d %d", &n, &m, &k, &q) != 4) return 0;
    int W = m + 2;
    /* D: 2D difference grid with 1 spare row and column; it is turned in place into the paint per
       tile (first 2D prefix sum), and then into P (second 2D prefix sum). Flat array, index i * W + j. */
    long long *D = calloc((size_t)(n + 2) * (size_t)W, sizeof(long long));
    for (int t = 0; t < k; t++) {
        int r1, c1, r2, c2;
        long long v;
        scanf("%d %d %d %d %lld", &r1, &c1, &r2, &c2, &v);
        D[r1 * W + c1] += v;
        D[r1 * W + c2 + 1] -= v;
        D[(r2 + 1) * W + c1] -= v;
        D[(r2 + 1) * W + c2 + 1] += v;
    }
    for (int pass = 0; pass < 2; pass++) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                D[i * W + j] += D[(i - 1) * W + j] + D[i * W + j - 1] - D[(i - 1) * W + j - 1];
            }
        }
    }
    char *out = malloc((size_t)q * 22 + 1);
    size_t len = 0;
    for (int t = 0; t < q; t++) {
        int r1, c1, r2, c2;
        scanf("%d %d %d %d", &r1, &c1, &r2, &c2);
        long long ans = D[r2 * W + c2] - D[(r1 - 1) * W + c2] - D[r2 * W + c1 - 1] + D[(r1 - 1) * W + c1 - 1];
        len += (size_t)sprintf(out + len, "%lld\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(D);
    return 0;
}
