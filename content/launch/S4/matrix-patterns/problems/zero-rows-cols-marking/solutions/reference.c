#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* One flat array: cell (i, j) is a[i * m + j], 0-based. */
    long long *a = malloc(sizeof(long long) * (size_t)n * m);
    for (long t = 0; t < (long)n * m; t++) scanf("%lld", &a[t]);
    /* Does row 0 / column 0 hold an original 0? Answer before any cell changes. */
    int row0 = 0, col0 = 0;
    for (int j = 0; j < m; j++)
        if (a[j] == 0) row0 = 1;
    for (int i = 0; i < n; i++)
        if (a[(long)i * m] == 0) col0 = 1;
    /* Row 0 and column 0 are the notebook for the other cells. */
    for (int i = 1; i < n; i++)
        for (int j = 1; j < m; j++)
            if (a[(long)i * m + j] == 0) {
                a[(long)i * m] = 0;
                a[j] = 0;
            }
    for (int i = 1; i < n; i++)
        if (a[(long)i * m] == 0)
            for (int j = 0; j < m; j++) a[(long)i * m + j] = 0;
    for (int j = 1; j < m; j++)
        if (a[j] == 0)
            for (int i = 1; i < n; i++) a[(long)i * m + j] = 0;
    if (row0)
        for (int j = 0; j < m; j++) a[j] = 0;
    if (col0)
        for (int i = 0; i < n; i++) a[(long)i * m] = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j) putchar(' ');
            printf("%lld", a[(long)i * m + j]);
        }
        putchar('\n');
    }
    free(a);
    return 0;
}
