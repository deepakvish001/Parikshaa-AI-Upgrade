#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_with_pass(int n, int m, int toll[][300]) {
    const long long inf = 1000000000000LL;
    long long keep[300], used[300];
    for (int c = 0; c < m; c++) keep[c] = used[c] = inf;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            long long a = keep[c], b = used[c];
            if (c > 0) {
                if (keep[c - 1] < a) a = keep[c - 1];
                if (used[c - 1] < b) b = used[c - 1];
            }
            if (r == 0 && c == 0) a = 0;
            keep[c] = a + toll[r][c];
            used[c] = b + toll[r][c] < a ? b + toll[r][c] : a;
        }
    }
    return used[m - 1];
}

int main(void) {
    static int toll[300][300];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) scanf("%d", &toll[i][j]);
    printf("%lld\n", cheapest_with_pass(n, m, toll));
    return 0;
}
