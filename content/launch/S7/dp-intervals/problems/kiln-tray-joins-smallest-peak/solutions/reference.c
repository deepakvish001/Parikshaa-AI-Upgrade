#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* m is the number of face sizes, n + 1. */
int lowest_heat(const int* p, int m) {
    static int dp[305][305];
    for (int gap = 2; gap < m; gap++) {
        for (int i = 0; i + gap < m; i++) {
            int j = i + gap;
            int low = 2000000000;
            for (int k = i + 1; k < j; k++) {
                int value = p[i] * p[k] * p[j];
                if (dp[i][k] > value) value = dp[i][k];
                if (dp[k][j] > value) value = dp[k][j];
                if (value < low) low = value;
            }
            dp[i][j] = low;
        }
    }
    return dp[0][m - 1];
}

int main(void) {
    int n;
    int p[305];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i <= n; i++) scanf("%d", &p[i]);
    printf("%d\n", lowest_heat(p, n + 1));
    return 0;
}
