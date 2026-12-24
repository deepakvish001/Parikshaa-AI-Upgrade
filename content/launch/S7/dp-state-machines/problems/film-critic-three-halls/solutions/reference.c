#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_festival(int n, int walk, int joy[][3]) {
    const long long NONE = -1000000000000LL;
    long long dp[8][3], next[8][3];
    for (int m = 0; m < 8; m++)
        for (int h = 0; h < 3; h++) dp[m][h] = NONE;
    for (int h = 0; h < 3; h++) dp[1 << h][h] = joy[0][h];
    for (int i = 1; i < n; i++) {
        for (int m = 0; m < 8; m++)
            for (int h = 0; h < 3; h++) next[m][h] = NONE;
        for (int h = 0; h < 3; h++)
            for (int mask = 1; mask < 8; mask++)
                for (int from = 0; from < 3; from++) {
                    long long value = dp[mask][from] - (from != h ? walk : 0) + joy[i][h];
                    if (value > next[mask | (1 << h)][h]) next[mask | (1 << h)][h] = value;
                }
        for (int m = 0; m < 8; m++)
            for (int h = 0; h < 3; h++) dp[m][h] = next[m][h];
    }
    long long best = dp[7][0];
    if (dp[7][1] > best) best = dp[7][1];
    if (dp[7][2] > best) best = dp[7][2];
    return best;
}

int main(void) {
    static int joy[50000][3];
    int n, walk;
    if (scanf("%d %d", &n, &walk) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &joy[i][0], &joy[i][1], &joy[i][2]);
    printf("%lld\n", best_festival(n, walk, joy));
    return 0;
}
