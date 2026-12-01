#include <stdio.h>

static int g[500][500];
static int t[500][500];

/* t gets m rows and n columns: the cell in row r, column c of g goes to row c, column r of t. */
void transpose(int n, int m) {
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) t[c][r] = g[r][c];
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    transpose(n, m);
    for (int c = 0; c < m; c++) {
        for (int r = 0; r < n; r++) {
            if (r > 0) putchar(' ');
            printf("%d", t[c][r]);
        }
        putchar('\n');
    }
    return 0;
}
