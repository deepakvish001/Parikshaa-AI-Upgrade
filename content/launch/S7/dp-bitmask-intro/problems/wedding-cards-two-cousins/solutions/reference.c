#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int later_return(int n, int t[][15]) {
    const int INF = 1000000000;
    int size = 1 << n;
    int* dp = (int*)malloc(size * n * sizeof(int));
    int* trip = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < size * n; i++) dp[i] = INF;
    for (int i = 0; i < n; i++) dp[(1 << i) * n + i] = t[0][i + 1];
    for (int mask = 1; mask < size; mask++) {
        int best = INF;
        for (int last = 0; last < n; last++) {
            int here = dp[mask * n + last];
            if (here == INF) continue;
            if (here + t[last + 1][0] < best) best = here + t[last + 1][0];
            for (int j = 0; j < n; j++) {
                if (mask >> j & 1) continue;
                int at = (mask | 1 << j) * n + j;
                if (here + t[last + 1][j + 1] < dp[at]) dp[at] = here + t[last + 1][j + 1];
            }
        }
        trip[mask] = best;
    }
    int answer = INF;
    for (int m = 0; m < size; m++) {
        int later = trip[m] > trip[size - 1 - m] ? trip[m] : trip[size - 1 - m];
        if (later < answer) answer = later;
    }
    free(dp);
    free(trip);
    return answer;
}

int main(void) {
    int n, t[15][15];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i <= n; i++)
        for (int j = 0; j <= n; j++)
            if (scanf("%d", &t[i][j]) != 1) return 0;
    printf("%d\n", later_return(n, t));
    return 0;
}
