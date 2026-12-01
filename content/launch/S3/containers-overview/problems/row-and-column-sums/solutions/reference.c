#include <stdio.h>
#include <stdlib.h>

/* No need to keep the grid: each cell is added to its row sum and its column sum as it is read. */
int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    long long *rowSum = calloc(r, sizeof(long long));
    long long *colSum = calloc(c, sizeof(long long));
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            long long v;
            if (scanf("%lld", &v) != 1) return 0;
            rowSum[i] += v;
            colSum[j] += v;
        }
    }
    char *out = malloc((size_t)(r + c) * 22 + 4);
    size_t len = 0;
    for (int i = 0; i < r; i++) len += sprintf(out + len, i ? " %lld" : "%lld", rowSum[i]);
    out[len++] = '\n';
    for (int j = 0; j < c; j++) len += sprintf(out + len, j ? " %lld" : "%lld", colSum[j]);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(rowSum);
    free(colSum);
    free(out);
    return 0;
}
