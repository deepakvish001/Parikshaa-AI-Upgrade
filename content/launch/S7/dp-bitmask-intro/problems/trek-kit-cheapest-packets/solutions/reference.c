#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cheapest_kit(int k, int m, const int* price, const int* covers) {
    const int INF = 1000000000;
    int size = 1 << k;
    int* dp = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < size; i++) dp[i] = INF;
    dp[0] = 0;
    for (int mask = 0; mask < size; mask++) {
        if (dp[mask] == INF) continue;
        for (int i = 0; i < m; i++) {
            int nxt = mask | covers[i];
            if (dp[mask] + price[i] < dp[nxt]) dp[nxt] = dp[mask] + price[i];
        }
    }
    int answer = dp[size - 1] < INF ? dp[size - 1] : -1;
    free(dp);
    return answer;
}

int main(void) {
    int k, m;
    if (scanf("%d %d", &k, &m) != 2) return 0;
    int price[105], covers[105];
    for (int i = 0; i < m; i++) {
        int c, x;
        if (scanf("%d %d", &price[i], &c) != 2) return 0;
        covers[i] = 0;
        while (c--) {
            if (scanf("%d", &x) != 1) return 0;
            covers[i] |= 1 << (x - 1);
        }
    }
    printf("%d\n", cheapest_kit(k, m, price, covers));
    return 0;
}
