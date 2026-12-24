#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int glaze_cost(const char* s, const int* w) {
    int n = (int)strlen(s);
    static int dp[305][305];
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i; j < n; j++) {
            int low = dp[i][j] + w[s[j] - 'a'];
            for (int k = i; k < j; k++) {
                if (s[k] == s[j] && dp[i][k + 1] + dp[k + 1][j] < low) low = dp[i][k + 1] + dp[k + 1][j];
            }
            dp[i][j + 1] = low;
        }
    }
    return dp[0][n];
}

int main(void) {
    static char s[305];
    int w[5];
    if (scanf("%304s", s) != 1) return 0;
    for (int i = 0; i < 5; i++) scanf("%d", &w[i]);
    printf("%d\n", glaze_cost(s, w));
    return 0;
}
