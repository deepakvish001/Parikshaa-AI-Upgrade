#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int removal_cost(const int* h, int n) {
    static int dp[305][305];
    for (int gap = 2; gap < n; gap++) {
        for (int i = 0; i + gap < n; i++) {
            int j = i + gap;
            int wall = h[i] > h[j] ? h[i] : h[j];
            int low = 2000000000;
            for (int k = i + 1; k < j; k++) {
                int value = dp[i][k] + dp[k][j] + h[k] * wall;
                if (value < low) low = value;
            }
            dp[i][j] = low;
        }
    }
    return dp[0][n - 1];
}

int main(void) {
    int n;
    int h[305];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", removal_cost(h, n));
    return 0;
}
