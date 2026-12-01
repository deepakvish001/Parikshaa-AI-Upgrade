#include <stdio.h>

/* C has no hash map, so each column is compared with each row directly, stopping at the first
   difference. That is at most 400 * 400 * 400 = 6.4 * 10^7 comparisons, fast enough here. */
static int g[400][400];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) scanf("%d", &g[r][c]);
    long long pairs = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            int same = 1;
            for (int k = 0; k < n; k++) {
                if (g[r][k] != g[k][c]) { same = 0; break; }
            }
            pairs += same;
        }
    }
    printf("%lld\n", pairs);
    return 0;
}
