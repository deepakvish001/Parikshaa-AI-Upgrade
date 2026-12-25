#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int shortest_trip(int n, int t[][16]) {
    const int INF = 1000000000;
    int size = 1 << n;
    int* dp = (int*)malloc(size * n * sizeof(int));
    for (int i = 0; i < size * n; i++) dp[i] = INF;
    for (int i = 0; i < n; i++) dp[(1 << i) * n + i] = t[0][i + 1];
    for (int mask = 1; mask < size; mask++) {
        for (int last = 0; last < n; last++) {
            int here = dp[mask * n + last];
            if (here == INF) continue;
            for (int j = 0; j < n; j++) {
                if (mask >> j & 1) continue;
                int at = (mask | 1 << j) * n + j;
                if (here + t[last + 1][j + 1] < dp[at]) dp[at] = here + t[last + 1][j + 1];
            }
        }
    }
    int best = INF;
    for (int i = 0; i < n; i++)
        if (dp[(size - 1) * n + i] < best) best = dp[(size - 1) * n + i];
    free(dp);
    return best;
}

int main(void) {
    int n, t[16][16];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i <= n; i++)
        for (int j = 0; j <= n; j++)
            if (scanf("%d", &t[i][j]) != 1) return 0;
    printf("%d\n", shortest_trip(n, t));
    return 0;
}
