#include <stdio.h>

static int g[300000];

/* The grid has n rows and m columns; cell (i, c) is g[i * m + c].
   Staircase walk: columns j .. m - 1 are 1 in the best row so far. */
int row_with_most_ones(int n, int m) {
    int j = m;
    int best = -1;
    for (int i = 0; i < n; i++) {
        if (j > 0 && g[i * m + j - 1] == 1) {
            while (j > 0 && g[i * m + j - 1] == 1) j--;
            best = i + 1;
        }
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m;
        scanf("%d %d", &n, &m);
        for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
        printf("%d\n", row_with_most_ones(n, m));
    }
    return 0;
}
