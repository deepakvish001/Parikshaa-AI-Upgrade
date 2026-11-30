#include <stdio.h>

static int g[500][500];

/* The 4 neighbours: up, down, left, right. */
static const int dr[4] = {-1, 1, 0, 0};
static const int dc[4] = {0, 0, -1, 1};

/* A peak is strictly bigger than every neighbour it has. Missing neighbours are skipped. */
int count_peaks(int n, int m) {
    int peaks = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            int is_peak = 1;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k];
                int nc = c + dc[k];
                if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                if (g[nr][nc] >= g[r][c]) {
                    is_peak = 0;
                    break;
                }
            }
            if (is_peak) peaks++;
        }
    }
    return peaks;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    printf("%d\n", count_peaks(n, m));
    return 0;
}
