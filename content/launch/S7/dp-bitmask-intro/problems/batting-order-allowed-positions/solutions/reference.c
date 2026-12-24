#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_orders(int n, char can[][20]) {
    const int MOD = 1000000007;
    int size = 1 << n;
    int* dp = (int*)calloc(size, sizeof(int));
    dp[0] = 1;
    for (int mask = 0; mask + 1 < size; mask++) {
        if (!dp[mask]) continue;
        int slot = __builtin_popcount(mask);
        for (int p = 0; p < n; p++) {
            if ((mask >> p & 1) || can[p][slot] != '1') continue;
            dp[mask | 1 << p] = (dp[mask | 1 << p] + dp[mask]) % MOD;
        }
    }
    int answer = dp[size - 1];
    free(dp);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char can[20][20];
    for (int i = 0; i < n; i++)
        if (scanf("%19s", can[i]) != 1) return 0;
    printf("%d\n", count_orders(n, can));
    return 0;
}
