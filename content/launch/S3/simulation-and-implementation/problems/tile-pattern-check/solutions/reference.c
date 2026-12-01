#include <stdio.h>

/* Every placement with top in 0..n-k and left in 0..m-k; only non-'?' cells are checked. */
static char g[500][502], pat[50][52];
static int ci[2500], cj[2500];
static char cv[2500];

int main(void) {
    int n, m, k, cells = 0;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int r = 0; r < n; r++)
        if (scanf("%501s", g[r]) != 1) return 0;
    for (int i = 0; i < k; i++) {
        if (scanf("%51s", pat[i]) != 1) return 0;
        for (int j = 0; j < k; j++)
            if (pat[i][j] != '?') {
                ci[cells] = i;
                cj[cells] = j;
                cv[cells++] = pat[i][j];
            }
    }
    long long count = 0;
    for (int top = 0; top + k <= n; top++)
        for (int left = 0; left + k <= m; left++) {
            int ok = 1;
            for (int t = 0; t < cells; t++)
                if (g[top + ci[t]][left + cj[t]] != cv[t]) {
                    ok = 0;
                    break;
                }
            count += ok;
        }
    printf("%lld\n", count);
    return 0;
}
