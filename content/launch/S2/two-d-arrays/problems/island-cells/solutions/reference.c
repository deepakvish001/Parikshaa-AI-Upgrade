#include <stdio.h>

static char g[500][502];
static const int dr[4] = {-1, 1, 0, 0};
static const int dc[4] = {0, 0, -1, 1};

/* A land cell is lone when none of its 4 neighbours inside the map is land. */
int count_lone(int n, int m) {
    int lone = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) {
            if (g[r][c] != '#') continue;
            int friends = 0;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[nr][nc] == '#') friends++;
            }
            if (friends == 0) lone++;
        }
    return lone;
}

/* A cell is on the border when it is in the first or last row (n) or the first or last column (m). */
int count_border(int n, int m) {
    int border = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++)
            if (g[r][c] == '#' && (r == 0 || r == n - 1 || c == 0 || c == m - 1)) border++;
    return border;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++) scanf("%501s", g[r]);
    printf("%d %d\n", count_lone(n, m), count_border(n, m));
    return 0;
}
