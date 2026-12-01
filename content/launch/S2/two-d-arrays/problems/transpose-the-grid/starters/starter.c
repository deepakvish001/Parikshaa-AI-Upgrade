#include <stdio.h>

static int g[500][500];
static int t[500][500];

/* Fill t with m rows and n columns: row c of t is column c of g (n rows, m columns). */
void transpose(int n, int m) {
    /* TODO: your code here */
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
