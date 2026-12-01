#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* g[i * m + j] */
    for (long long p = 0; p < (long long)n * m; p++) scanf("%d", &g[p]);
    int *vals = malloc(sizeof(int) * (size_t)(n < m ? n : m));
    /* slants start at (n - 1, 0), ..., (0, 0), then (0, 1), ..., (0, m - 1) */
    for (int s = 0; s < n + m - 1; s++) {
        int si = s < n ? n - 1 - s : 0;
        int sj = s < n ? 0 : s - n + 1;
        int k = (n - si < m - sj) ? n - si : m - sj;
        for (int t = 0; t < k; t++) vals[t] = g[(size_t)(si + t) * m + sj + t];
        qsort(vals, (size_t)k, sizeof(int), cmp_int);
        for (int t = 0; t < k; t++) g[(size_t)(si + t) * m + sj + t] = vals[t];
    }
    char *out = malloc((size_t)n * m * 8 + 16);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j > 0) out[len++] = ' ';
            len += (size_t)sprintf(out + len, "%d", g[(size_t)i * m + j]);
        }
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(vals);
    free(g);
    return 0;
}
