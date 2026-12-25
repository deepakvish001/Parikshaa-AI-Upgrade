#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_films(int m, int length, int p, int shared[][2]) {
    const int MOD = 1000000007;
    int open[8], dp[256] = {0}, nx[256];
    for (int c = 0; c < m; c++) open[c] = ((1 << m) - 1) ^ (1 << c);
    for (int i = 0; i < p; i++) {
        int u = shared[i][0] - 1, v = shared[i][1] - 1;
        open[u] &= ~(1 << v);
        open[v] &= ~(1 << u);
    }
    dp[0] = 1;
    for (int step = 0; step < length; step++) {
        memset(nx, 0, sizeof nx);
        for (int banned = 0; banned < (1 << m); banned++) {
            if (!dp[banned]) continue;
            for (int c = 0; c < m; c++) {
                if (banned >> c & 1) continue;
                int after = (banned | ((1 << c) - 1)) & open[c];
                nx[after] = (nx[after] + dp[banned]) % MOD;
            }
        }
        memcpy(dp, nx, sizeof dp);
    }
    int total = 0;
    for (int s = 0; s < (1 << m); s++) total = (total + dp[s]) % MOD;
    return total;
}

int main(void) {
    int m, length, p, shared[28][2];
    if (scanf("%d %d %d", &m, &length, &p) != 3) return 0;
    for (int i = 0; i < p; i++) scanf("%d %d", &shared[i][0], &shared[i][1]);
    printf("%d\n", count_films(m, length, p, shared));
    return 0;
}
