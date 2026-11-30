#include <stdio.h>

static char g[500][502];
static char result[500][502];

/* The 4 neighbours: up, down, left, right. */
static const int dr[4] = {-1, 1, 0, 0};
static const int dc[4] = {0, 0, -1, 1};

/* Fill result: every '.' of g becomes the number of mines among its 4 neighbours, '*' stays. */
void mark_counts(int n, int m) {
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            result[r][c] = g[r][c];
            if (g[r][c] == '*') continue;
            int mines = 0;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k];
                int nc = c + dc[k];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                if (g[nr][nc] == '*') mines++;
            }
            result[r][c] = (char) ('0' + mines);
        }
        result[r][m] = '\0';
    }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++) scanf("%501s", g[r]);
    mark_counts(n, m);
    for (int r = 0; r < n; r++) puts(result[r]);
    return 0;
}
