#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_orders(int n, int k, const char* p) {
    const int MOD = 1000000007;
    int m = strlen(p);
    int to[30][2], hit[30][2];
    char t[32];
    for (int s = 0; s < m; s++) {
        for (int c = 0; c < 2; c++) {
            memcpy(t, p, s);
            t[s] = "LR"[c];
            hit[s][c] = s + 1 == m && memcmp(t, p, m) == 0;
            int len = s + 1 < m - 1 ? s + 1 : m - 1;
            while (memcmp(t + s + 1 - len, p, len) != 0) len--;
            to[s][c] = len;
        }
    }
    static int dp[30][21], next[30][21];
    memset(dp, 0, sizeof(dp));
    dp[0][0] = 1;
    for (int position = 0; position < n; position++) {
        memset(next, 0, sizeof(next));
        for (int s = 0; s < m; s++)
            for (int c = 0; c < 2; c++)
                for (int j = hit[s][c]; j <= k; j++)
                    next[to[s][c]][j] = (next[to[s][c]][j] + dp[s][j - hit[s][c]]) % MOD;
        memcpy(dp, next, sizeof(dp));
    }
    long long total = 0;
    for (int s = 0; s < m; s++) total += dp[s][k];
    return (int)(total % MOD);
}

int main(void) {
    int n, k;
    char p[32];
    if (scanf("%d %d %31s", &n, &k, p) != 3) return 0;
    printf("%d\n", count_orders(n, k, p));
    return 0;
}
