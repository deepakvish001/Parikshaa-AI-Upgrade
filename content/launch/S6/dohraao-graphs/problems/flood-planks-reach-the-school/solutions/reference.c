#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char grid[301][302];
static int best[90000], now_cells[200000], later_cells[200000];

int fewest_planks(int r, int c, int reach) {
    int big = 1000000000, dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int i = 0; i < r * c; i++) best[i] = big;
    best[0] = 0;
    int now_size = 1;
    now_cells[0] = 0;
    for (int planks = 0; now_size > 0; planks++) {
        int later_size = 0;
        for (int h = 0; h < now_size; h++) {
            int cell = now_cells[h];
            if (best[cell] < planks) continue;
            int i = cell / c, j = cell % c;
            for (int k = 0; k < 4; k++) {
                for (int d = 1; d <= reach; d++) {
                    int x = i + dr[k] * d, y = j + dc[k] * d;
                    if (x < 0 || x >= r || y < 0 || y >= c) break;
                    int cost = planks + (d > 1);
                    if (grid[x][y] == '.' && cost < best[x * c + y]) {
                        best[x * c + y] = cost;
                        if (d == 1) now_cells[now_size++] = x * c + y;
                        else later_cells[later_size++] = x * c + y;
                    }
                }
            }
        }
        for (int h = 0; h < later_size; h++) now_cells[h] = later_cells[h];
        now_size = later_size;
    }
    return best[r * c - 1] < big ? best[r * c - 1] : -1;
}

int main(void) {
    int r, c, reach;
    if (scanf("%d %d %d", &r, &c, &reach) != 3) return 0;
    for (int i = 0; i < r; i++) scanf("%301s", grid[i]);
    printf("%d\n", fewest_planks(r, c, reach));
    return 0;
}
