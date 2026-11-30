#include <stdio.h>

/* 1-based rows and columns; row 0 and column 0 stay 0. Totals reach 10^15 in size, so long long. */
static long long P[1001][1001];

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            long long x;
            scanf("%lld", &x);
            P[i][j] = x + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
        }
    }
    long long best = P[k][k]; /* the first square, a real one, not 0 */
    int br = 1, bc = 1;
    for (int r = 1; r <= n - k + 1; r++) {
        for (int c = 1; c <= m - k + 1; c++) {
            int r2 = r + k - 1, c2 = c + k - 1;
            long long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
            if (total > best) { /* strictly larger: ties keep the earlier row, then column */
                best = total;
                br = r;
                bc = c;
            }
        }
    }
    printf("%lld %d %d\n", best, br, bc);
    return 0;
}
