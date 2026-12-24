#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cheapest_trip(int n, int m, int east[][200], int south[][200]) {
    int cost[200] = {0};
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            int north = r > 0 ? cost[c] + south[r - 1][c] : 1000000000;
            int west = c > 0 ? cost[c - 1] + east[r][c - 1] : 1000000000;
            cost[c] = r + c > 0 ? (north < west ? north : west) : 0;
        }
    }
    return cost[m - 1];
}

int main(void) {
    static int east[200][200], south[200][200];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c + 1 < m; c++) scanf("%d", &east[r][c]);
    for (int r = 0; r + 1 < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &south[r][c]);
    printf("%d\n", cheapest_trip(n, m, east, south));
    return 0;
}
