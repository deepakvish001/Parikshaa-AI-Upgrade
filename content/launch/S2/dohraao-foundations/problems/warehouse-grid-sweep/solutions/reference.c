#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* One sweep over the grid fills both kinds of totals. Box 0 is unused. */
    long long *row_total = calloc((size_t)n + 1, sizeof(long long));
    long long *col_total = calloc((size_t)m + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            long long x;
            scanf("%lld", &x);
            row_total[i] += x;
            col_total[j] += x;
        }
    }
    int q;
    scanf("%d", &q);
    while (q--) {
        char kind[4];
        int idx;
        scanf("%3s %d", kind, &idx);
        long long answer = (kind[0] == 'R') ? row_total[idx] : col_total[idx];
        printf("%lld\n", answer);
    }
    free(row_total);
    free(col_total);
    return 0;
}
