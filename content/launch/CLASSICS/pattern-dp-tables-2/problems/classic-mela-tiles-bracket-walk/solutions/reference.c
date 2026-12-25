#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return 1 if some right/down path is balanced, else 0. */
int balanced_path(char grid[101][128], int m, int n) {
    static char reach[101][256];
    char now[256];
    int top = m + n;
    memset(reach, 0, sizeof(reach));
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            int step = grid[i][j] == '(' ? 1 : -1;
            memset(now, 0, sizeof(now));
            for (int c = 0; c <= top; c++) {
                int before = reach[j][c] || (j > 0 && reach[j - 1][c]) || (i == 0 && j == 0 && c == 0);
                if (before && c + step >= 0 && c + step <= top) now[c + step] = 1;
            }
            memcpy(reach[j], now, sizeof(now));
        }
    }
    return reach[n - 1][0];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char grid[101][128];
    while (t--) {
        int m, n;
        if (scanf("%d %d", &m, &n) != 2) return 0;
        for (int i = 0; i < m; i++) scanf("%127s", grid[i]);
        puts(balanced_path(grid, m, n) ? "YES" : "NO");
    }
    return 0;
}
