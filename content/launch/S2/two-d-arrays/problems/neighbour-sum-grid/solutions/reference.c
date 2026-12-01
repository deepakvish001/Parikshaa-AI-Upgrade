#include <stdio.h>

static int g[500][500];
static int s[500][500];

/* The 4 neighbours: up, down, left, right. */
static const int dr[4] = {-1, 1, 0, 0};
static const int dc[4] = {0, 0, -1, 1};

/* Fill s: s[r][c] is the sum of the neighbours of (r, c) inside the grid, not the cell itself. */
void neighbour_sums(int n, int m) {
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            int total = 0;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k];
                int nc = c + dc[k];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                total += g[nr][nc];
            }
            s[r][c] = total;
        }
    }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    neighbour_sums(n, m);
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (c > 0) putchar(' ');
            printf("%d", s[r][c]);
        }
        putchar('\n');
    }
    return 0;
}
