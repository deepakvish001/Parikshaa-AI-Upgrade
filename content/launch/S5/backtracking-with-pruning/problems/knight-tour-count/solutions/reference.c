#include <stdio.h>

static const int DR[8] = {-2, -2, -1, -1, 1, 1, 2, 2};
static const int DC[8] = {-1, 1, -2, 2, -2, 2, -1, 1};

int visited[6][6];       /* squares on the path (blocked squares count as visited) */
int deg[6][6];           /* unvisited free squares one knight move away */
int nbr_r[6][6][8], nbr_c[6][6][8], nbr_n[6][6]; /* the free squares one knight move away */
int dead = 0;            /* unvisited free squares with deg 0 */

void visit(int r, int c) {
    visited[r][c] = 1;
    if (deg[r][c] == 0) dead--;
    for (int k = 0; k < nbr_n[r][c]; k++) {
        int nr = nbr_r[r][c][k], nc = nbr_c[r][c][k];
        deg[nr][nc]--;
        if (deg[nr][nc] == 0 && !visited[nr][nc]) dead++;
    }
}

void unvisit(int r, int c) {
    for (int k = 0; k < nbr_n[r][c]; k++) {
        int nr = nbr_r[r][c][k], nc = nbr_c[r][c][k];
        if (deg[nr][nc] == 0 && !visited[nr][nc]) dead--;
        deg[nr][nc]++;
    }
    if (deg[r][c] == 0) dead++;
    visited[r][c] = 0;
}

/* The knight stands on (r, c); left free squares are still unvisited.
   Return how many ways it can visit all of them, each exactly once. */
long long count_tours(int r, int c, int left) {
    if (left == 0) return 1;
    /* Dead-square check: such a square could only be the last one. */
    if (left > 1 && dead > 0) return 0;
    long long total = 0;
    for (int k = 0; k < nbr_n[r][c]; k++) {
        int nr = nbr_r[r][c][k], nc = nbr_c[r][c][k];
        if (!visited[nr][nc]) {
            visit(nr, nc);
            total += count_tours(nr, nc, left - 1);
            unvisit(nr, nc);
        }
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int rows, cols, sr, sc, free_count = 0;
        char grid[6][8];
        if (scanf("%d %d %d %d", &rows, &cols, &sr, &sc) != 4) return 0;
        for (int r = 0; r < rows; r++)
            if (scanf("%7s", grid[r]) != 1) return 0;
        dead = 0;
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                visited[r][c] = grid[r][c] == '#';
                nbr_n[r][c] = 0;
                if (grid[r][c] == '#') continue;
                free_count++;
                for (int k = 0; k < 8; k++) {
                    int nr = r + DR[k], nc = c + DC[k];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == '.') {
                        nbr_r[r][c][nbr_n[r][c]] = nr;
                        nbr_c[r][c][nbr_n[r][c]] = nc;
                        nbr_n[r][c]++;
                    }
                }
            }
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                deg[r][c] = nbr_n[r][c];
                if (grid[r][c] == '.' && deg[r][c] == 0) dead++;
            }
        visit(sr, sc);
        printf("%lld\n", count_tours(sr, sc, free_count - 1));
    }
    return 0;
}
