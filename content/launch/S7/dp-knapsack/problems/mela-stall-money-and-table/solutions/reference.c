#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_stock(int n, int M, int S, const int* cost, const int* area, const int* gain) {
    static int best[105][105];
    for (int i = 0; i < n; i++) {
        for (int money = M; money >= cost[i]; money--) {
            for (int room = S; room >= area[i]; room--) {
                int with = best[money - cost[i]][room - area[i]] + gain[i];
                if (with > best[money][room]) best[money][room] = with;
            }
        }
    }
    return best[M][S];
}

int main(void) {
    int n, M, S, cost[100], area[100], gain[100];
    if (scanf("%d %d %d", &n, &M, &S) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &cost[i], &area[i], &gain[i]);
    printf("%d\n", best_stock(n, M, S, cost, area, gain));
    return 0;
}
