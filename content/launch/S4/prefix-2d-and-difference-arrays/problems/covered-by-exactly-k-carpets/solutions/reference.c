#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, k, t;
    if (scanf("%d %d %d %d", &n, &m, &k, &t) != 4) return 0;
    /* D is (n + 2) x (m + 2), stored flat: D[i][j] is d[i * W + j]. The spare row and
       column let D[r2 + 1][c2 + 1] exist when a sheet reaches the last row or column. */
    int W = m + 2;
    int *d = calloc((size_t)(n + 2) * (size_t)W, sizeof(int));
    for (int s = 0; s < k; s++) {
        int r1, c1, r2, c2;
        scanf("%d %d %d %d", &r1, &c1, &r2, &c2);
        d[r1 * W + c1] += 1;
        d[r1 * W + c2 + 1] -= 1;
        d[(r2 + 1) * W + c1] -= 1;
        d[(r2 + 1) * W + c2 + 1] += 1;
    }
    long long exact = 0, covered = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            int *cell = &d[i * W + j];
            *cell += cell[-1] + cell[-W] - cell[-W - 1];
            if (*cell == t) exact++;
            if (*cell > 0) covered++;
        }
    }
    printf("%lld %lld\n", exact, covered);
    free(d);
    return 0;
}
