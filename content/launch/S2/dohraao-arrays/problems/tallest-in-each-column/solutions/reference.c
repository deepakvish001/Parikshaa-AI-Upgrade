#include <stdio.h>

static int g[100000];
static int ans[100000];

/* The grid is stored row after row in one array: cell (r, c) is g[r * m + c].
   For each column keep the box row of the tallest; strict > keeps the first. */
void tallest_rows(const int *g, int n, int m, int *ans) {
    for (int c = 0; c < m; c++) {
        int best = 0;
        for (int r = 1; r < n; r++) {
            if (g[r * m + c] > g[best * m + c]) best = r;
        }
        ans[c] = best + 1;
    }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    tallest_rows(g, n, m, ans);
    for (int c = 0; c < m; c++) {
        if (c > 0) putchar(' ');
        printf("%d", ans[c]);
    }
    putchar('\n');
    return 0;
}
