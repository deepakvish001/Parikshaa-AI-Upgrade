#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* towns holds six numbers for each town: cost and comfort of the three stays. */
int best_trip(int budget, int n, const int* towns) {
    int* dp = (int*)malloc(sizeof(int) * (budget + 1));
    int* nxt = (int*)malloc(sizeof(int) * (budget + 1));
    for (int s = 0; s <= budget; s++) dp[s] = -1;
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int s = 0; s <= budget; s++) nxt[s] = -1;
        for (int k = 0; k < 3; k++) {
            int cost = towns[6 * i + 2 * k], comfort = towns[6 * i + 2 * k + 1];
            for (int s = cost; s <= budget; s++) {
                if (dp[s - cost] >= 0 && dp[s - cost] + comfort > nxt[s]) nxt[s] = dp[s - cost] + comfort;
            }
        }
        for (int s = 0; s <= budget; s++) dp[s] = nxt[s];
    }
    int best = -1;
    for (int s = 0; s <= budget; s++)
        if (dp[s] > best) best = dp[s];
    free(dp);
    free(nxt);
    return best;
}

int main(void) {
    int n, budget;
    if (scanf("%d %d", &n, &budget) != 2) return 0;
    int* towns = (int*)malloc(sizeof(int) * 6 * n);
    for (int i = 0; i < 6 * n; i++) scanf("%d", &towns[i]);
    printf("%d\n", best_trip(budget, n, towns));
    free(towns);
    return 0;
}
