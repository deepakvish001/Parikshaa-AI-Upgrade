#include <stdio.h>

static int g[500][500];

/* The 4 neighbours: up, down, left, right. */
static const int dr[4] = {-1, 1, 0, 0};
static const int dc[4] = {0, 0, -1, 1};

/* Return how many cells of g (n rows, m columns) are strictly bigger than every neighbour they have. */
int count_peaks(int n, int m) {
    int peaks = 0;
    /* TODO: your code here */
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
