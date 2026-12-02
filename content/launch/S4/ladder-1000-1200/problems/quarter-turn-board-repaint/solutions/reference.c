#include <stdio.h>

static char g[900][902];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%901s", g[i]);
    /* A quarter turn sends (i, j) to (j, n - 1 - i): the squares fall into groups of 4.
       Repaint the minority of each group. Each group is counted from all 4 of its squares. */
    long long total = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            int ones = (g[i][j] == '1') + (g[j][n - 1 - i] == '1') +
                       (g[n - 1 - i][n - 1 - j] == '1') + (g[n - 1 - j][i] == '1');
            total += ones < 4 - ones ? ones : 4 - ones;
        }
    printf("%lld\n", total / 4);
    return 0;
}
