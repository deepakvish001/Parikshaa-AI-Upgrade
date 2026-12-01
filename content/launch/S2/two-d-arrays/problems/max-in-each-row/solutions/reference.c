#include <stdio.h>

static int g[500][500];
static int cols[500];

/* The column (from 0) of the biggest value in row (m values). On a tie, the first one wins. */
int first_max_index(const int *row, int m) {
    int best_c = 0;
    for (int c = 1; c < m; c++) {
        if (row[c] > row[best_c]) best_c = c;
    }
    return best_c;
}

/* cols[r] is the first max column of row r. Store in *best_r and *best_c the biggest cell,
   the first one in row-major order on a tie. */
void overall_best(int n, int *best_r, int *best_c) {
    *best_r = 0;
    *best_c = cols[0];
    for (int r = 1; r < n; r++) {
        int c = cols[r];
        if (g[r][c] > g[*best_r][*best_c]) {
            *best_r = r;
            *best_c = c;
        }
    }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    for (int r = 0; r < n; r++) {
        int c = first_max_index(g[r], m);
        cols[r] = c;
        printf("%d %d\n", g[r][c], c + 1);
    }
    int best_r, best_c;
    overall_best(n, &best_r, &best_c);
    printf("%d %d\n", best_r + 1, best_c + 1);
    return 0;
}
