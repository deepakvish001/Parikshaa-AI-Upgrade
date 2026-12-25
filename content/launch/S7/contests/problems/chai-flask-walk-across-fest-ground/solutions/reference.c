#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_heat(const int* grid, int r, int c, int s, int h) {
    static long long keep[305], used[305];
    for (int j = 0; j < c; j++) keep[j] = used[j] = 0;
    keep[0] = s;
    for (int i = 0; i < r; i++) {
        long long a = 0, b = 0;
        for (int j = 0; j < c; j++) {
            long long d = grid[i * c + j];
            long long x = keep[j] > a ? keep[j] : a;
            long long y = used[j] > b ? used[j] : b;
            a = (x > 0 && x + d > 0) ? (x + d < h ? x + d : h) : 0;
            b = (y > 0 && y + d > 0) ? (y + d < h ? y + d : h) : 0;
            if (x > b) b = x;
            keep[j] = a;
            used[j] = b;
        }
    }
    long long best = keep[c - 1] > used[c - 1] ? keep[c - 1] : used[c - 1];
    return best > 0 ? (int)best : -1;
}

int main(void) {
    int r, c, s, h;
    static int grid[90005];
    if (scanf("%d %d %d %d", &r, &c, &s, &h) != 4) return 0;
    for (int i = 0; i < r * c; i++) scanf("%d", &grid[i]);
    printf("%d\n", best_heat(grid, r, c, s, h));
    return 0;
}
