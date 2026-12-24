#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int net_cost(const int* w, int n) {
    static int dp[305][305];
    int total[305];
    total[0] = 0;
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + w[i];
    for (int length = 2; length <= n; length++) {
        for (int i = 0; i + length <= n; i++) {
            int j = i + length - 1;
            int split = 2000000000;
            for (int k = i; k < j; k++) {
                int value = dp[i][k] + dp[k + 1][j];
                if (value < split) split = value;
            }
            dp[i][j] = split + total[j + 1] - total[i];
        }
    }
    return dp[0][n - 1];
}

int main(void) {
    int n;
    int w[305];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", net_cost(w, n));
    return 0;
}
