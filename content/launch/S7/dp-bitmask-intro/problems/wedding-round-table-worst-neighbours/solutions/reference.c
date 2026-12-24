#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int calmest_table(int n, int q[][15]) {
    const int INF = 2000000000;
    int size = 1 << n;
    int* dp = (int*)malloc(size * n * sizeof(int));
    for (int i = 0; i < size * n; i++) dp[i] = INF;
    dp[n] = 0;
    for (int mask = 1; mask < size; mask += 2) {
        for (int last = 0; last < n; last++) {
            int here = dp[mask * n + last];
            if (here == INF) continue;
            for (int j = 0; j < n; j++) {
                if (mask >> j & 1) continue;
                int at = (mask | 1 << j) * n + j;
                int worst = here > q[last][j] ? here : q[last][j];
                if (worst < dp[at]) dp[at] = worst;
            }
        }
    }
    int best = INF;
    for (int last = 1; last < n; last++) {
        int worst = dp[(size - 1) * n + last];
        if (q[last][0] > worst) worst = q[last][0];
        if (worst < best) best = worst;
    }
    free(dp);
    return best;
}

int main(void) {
    int n, q[15][15];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (scanf("%d", &q[i][j]) != 1) return 0;
    printf("%d\n", calmest_table(n, q));
    return 0;
}
