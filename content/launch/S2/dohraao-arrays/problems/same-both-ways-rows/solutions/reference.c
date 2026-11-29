#include <stdio.h>

static int g[100000];

/* The grid is stored row after row in one array: cell (r, c) is g[r * m + c].
   A row reads the same both ways when every box j matches its mirror box m - 1 - j. */
int count_same_rows(const int *g, int n, int m) {
    int count = 0;
    for (int r = 0; r < n; r++) {
        int same = 1;
        for (int j = 0; j < m / 2; j++) {
            if (g[r * m + j] != g[r * m + (m - 1 - j)]) {
                same = 0;
                break;
            }
        }
        if (same) count++;
    }
    return count;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    printf("%d\n", count_same_rows(g, n, m));
    return 0;
}
