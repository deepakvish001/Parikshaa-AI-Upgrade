#include <stdio.h>

static int g[500][500];

/* The first and the last row count whole; every middle row counts only its two end cells. */
long long border_sum(int n, int m) {
    long long total = 0;
    for (int r = 0; r < n; r++) {
        if (r == 0 || r == n - 1) {
            for (int c = 0; c < m; c++) total += g[r][c];
        } else {
            total += g[r][0];
            if (m > 1) total += g[r][m - 1];
        }
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    printf("%lld\n", border_sum(n, m));
    return 0;
}
