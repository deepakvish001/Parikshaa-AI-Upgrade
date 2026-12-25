#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns n strings of length m ('-', '|', pillar '#') with exactly h flat planks, or NULL if none. */
char** lay_planks(int n, int m, int h, int r, int c) {
    if (n % 2 == 0 || m % 2 == 0 || (r + c) % 2 != 0) return NULL;
    int most = (n * m - 1) / 2 - (r % 2 ? (n - 1) / 2 : (n + 1) / 2);
    int least = c % 2 ? (m - 1) / 2 : (m + 1) / 2;
    if (h < least || h > most || (most - h) % 2 != 0) return NULL;
    char** grid = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        grid[i] = (char*)malloc(m + 1);
        memset(grid[i], '-', m);
        grid[i][m] = '\0';
    }
    int R = r - 1, C = c - 1;
    int (*squares)[2] = malloc(((size_t)n * m / 4 + 1) * sizeof *squares);
    int pairs[260];
    int count = 0, used = 0;
    grid[R][C] = '#';
    if (r % 2) {
        for (int i = 0; i < R; i += 2) pairs[used++] = i;
        for (int i = R + 1; i < n; i += 2) pairs[used++] = i;
    } else {
        grid[R - 1][C + 1] = grid[R][C + 1] = '|';
        grid[R][C - 1] = grid[R + 1][C - 1] = '|';
        for (int j = 0; j < C - 1; j += 2, count++) squares[count][0] = R - 1, squares[count][1] = j;
        for (int j = C + 2; j < m; j += 2, count++) squares[count][0] = R - 1, squares[count][1] = j;
        for (int i = 0; i < R - 1; i += 2) pairs[used++] = i;
        for (int i = R + 2; i < n; i += 2) pairs[used++] = i;
    }
    for (int p = 0; p < used; p++) {
        int i = pairs[p];
        grid[i][0] = grid[i + 1][0] = '|';
        for (int j = 1; j < m; j += 2, count++) squares[count][0] = i, squares[count][1] = j;
    }
    for (int s = 0; s < (most - h) / 2; s++) {
        int i = squares[s][0], j = squares[s][1];
        grid[i][j] = grid[i][j + 1] = grid[i + 1][j] = grid[i + 1][j + 1] = '|';
    }
    free(squares);
    return grid;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m, h, r, c;
        if (scanf("%d %d %d %d %d", &n, &m, &h, &r, &c) != 5) return 0;
        char** grid = lay_planks(n, m, h, r, c);
        if (grid == NULL) {
            puts("-1");
            continue;
        }
        for (int i = 0; i < n; i++) {
            puts(grid[i]);
            free(grid[i]);
        }
        free(grid);
    }
    return 0;
}
