#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int least_effort(const int* a, int n) {
    static int dp[305][305];
    int pre[306];
    int m = 2 * n - 1;
    pre[0] = 0;
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
    for (int length = 2; length <= n; length++) {
        for (int i = 0; i + length <= m; i++) {
            int j = i + length - 1;
            int low = 2000000000;
            for (int k = i; k < j; k++) {
                int value = dp[i][k] + dp[k + 1][j] + abs(2 * pre[k + 1] - pre[i] - pre[j + 1]);
                if (value < low) low = value;
            }
            dp[i][j] = low;
        }
    }
    int answer = 2000000000;
    for (int i = 0; i < n; i++)
        if (dp[i][i + n - 1] < answer) answer = dp[i][i + n - 1];
    return answer;
}

int main(void) {
    int n;
    int a[155];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", least_effort(a, n));
    return 0;
}
