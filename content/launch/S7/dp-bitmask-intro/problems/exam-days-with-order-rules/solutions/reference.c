#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_timetable(int n, int score[][17], const int* before) {
    int size = 1 << n;
    int* dp = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < size; i++) dp[i] = -1;
    dp[0] = 0;
    for (int mask = 0; mask + 1 < size; mask++) {
        if (dp[mask] < 0) continue;
        int day = __builtin_popcount(mask);
        for (int p = 0; p < n; p++) {
            if ((mask >> p & 1) || (before[p] & mask) != before[p]) continue;
            int total = dp[mask] + score[p][day];
            if (total > dp[mask | 1 << p]) dp[mask | 1 << p] = total;
        }
    }
    int answer = dp[size - 1];
    free(dp);
    return answer;
}

int main(void) {
    int n, m, score[17][17], before[17] = {0};
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (scanf("%d", &score[i][j]) != 1) return 0;
    while (m--) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) return 0;
        before[b - 1] |= 1 << (a - 1);
    }
    printf("%d\n", best_timetable(n, score, before));
    return 0;
}
