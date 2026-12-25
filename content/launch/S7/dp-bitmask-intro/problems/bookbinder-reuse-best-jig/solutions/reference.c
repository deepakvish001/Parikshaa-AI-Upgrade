#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fastest_binding(int n, const int* take, int save[][15]) {
    const int INF = 1000000000;
    int size = 1 << n;
    int* dp = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < size; i++) dp[i] = INF;
    dp[0] = 0;
    for (int mask = 0; mask + 1 < size; mask++) {
        for (int i = 0; i < n; i++) {
            if (mask >> i & 1) continue;
            int best = 0;
            for (int j = 0; j < n; j++)
                if ((mask >> j & 1) && save[j][i] > best) best = save[j][i];
            int total = dp[mask] + take[i] - best;
            if (total < dp[mask | 1 << i]) dp[mask | 1 << i] = total;
        }
    }
    int answer = dp[size - 1];
    free(dp);
    return answer;
}

int main(void) {
    int n, take[15], save[15][15];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &take[i]) != 1) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (scanf("%d", &save[i][j]) != 1) return 0;
    printf("%d\n", fastest_binding(n, take, save));
    return 0;
}
