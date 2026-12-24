#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_marks(int n, int cap, const int* gain) {
    long long dp[11], next[11];
    for (int e = 0; e <= cap; e++) dp[e] = -1;
    dp[cap] = 0;
    for (int i = 0; i < n; i++) {
        for (int e = 0; e <= cap; e++) next[e] = -1;
        for (int e = 0; e <= cap; e++) {
            if (dp[e] < 0) continue;
            int up = e + 2 < cap ? e + 2 : cap;
            if (dp[e] > next[up]) next[up] = dp[e];
            if (e > 0 && dp[e] + gain[i] > next[e - 1]) next[e - 1] = dp[e] + gain[i];
        }
        for (int e = 0; e <= cap; e++) dp[e] = next[e];
    }
    long long best = 0;
    for (int e = 0; e <= cap; e++)
        if (dp[e] > best) best = dp[e];
    return best;
}

int main(void) {
    static int gain[50000];
    int n, cap;
    if (scanf("%d %d", &n, &cap) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &gain[i]);
    printf("%lld\n", best_marks(n, cap, gain));
    return 0;
}
