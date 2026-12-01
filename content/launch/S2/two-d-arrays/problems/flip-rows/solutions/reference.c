#include <stdio.h>

static int g[500][500];
static int f[500][500];
static int mir[500][500];

/* Fill f with the rows of g in the opposite order: the last row first. */
void flip_upside_down(int n, int m) {
    int j = 0;
    for (int r = n - 1; r >= 0; r--) {
        for (int c = 0; c < m; c++) f[j][c] = g[r][c];
        j++;
    }
}

/* Fill mir: every row of g read from right to left. */
void mirror_left_right(int n, int m) {
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) mir[r][c] = g[r][m - 1 - c];
}

void print_grid(int a[500][500], int n, int m) {
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (c > 0) putchar(' ');
            printf("%d", a[r][c]);
        }
        putchar('\n');
    }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    flip_upside_down(n, m);
    mirror_left_right(n, m);
    print_grid(f, n, m);
    print_grid(mir, n, m);
    return 0;
}
