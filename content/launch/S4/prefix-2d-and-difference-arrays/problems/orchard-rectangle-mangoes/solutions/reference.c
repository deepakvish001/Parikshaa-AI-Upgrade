#include <stdio.h>

/* 1-based rows and columns; row 0 and column 0 stay 0. Totals reach 10^15, so long long. */
static long long P[1001][1001];

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            long long x;
            scanf("%lld", &x);
            P[i][j] = x + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
        }
    }
    for (int k = 0; k < q; k++) {
        int r1, c1, r2, c2;
        scanf("%d %d %d %d", &r1, &c1, &r2, &c2);
        /* Big corner block, minus the strip above, minus the strip on the left, plus the corner cut twice. */
        long long total = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
        printf("%lld\n", total);
    }
    return 0;
}
