#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_ways(int n, int m, char grid[][501]) {
    int ways[500] = {0};
    ways[0] = 1;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (grid[r][c] == '#') ways[c] = 0;
            else if (c > 0) ways[c] = (ways[c] + ways[c - 1]) % 1000000007;
        }
    }
    return ways[m - 1];
}

int main(void) {
    static char grid[500][501];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%500s", grid[i]);
    printf("%d\n", count_ways(n, m, grid));
    return 0;
}
