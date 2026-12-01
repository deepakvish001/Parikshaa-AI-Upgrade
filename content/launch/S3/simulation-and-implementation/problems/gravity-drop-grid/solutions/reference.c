#include <stdio.h>
#include <stdlib.h>

/* Column by column from the bottom up; land is the lowest row the next pebble can reach. */
static char g[1000][1002];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        if (scanf("%1001s", g[r]) != 1) return 0;
    for (int c = 0; c < m; c++) {
        int land = n - 1;
        for (int r = n - 1; r >= 0; r--) {
            if (g[r][c] == '#') {
                land = r - 1;
            } else if (g[r][c] == '*') {
                g[r][c] = '.';
                g[land][c] = '*';
                land--;
            }
        }
    }
    char *out = malloc((size_t)n * (m + 1) + 1);
    size_t pos = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) out[pos++] = g[r][c];
        out[pos++] = '\n';
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
