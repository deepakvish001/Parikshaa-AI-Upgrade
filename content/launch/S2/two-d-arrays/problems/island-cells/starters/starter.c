#include <stdio.h>

static char g[500][502];
static const int dr[4] = {-1, 1, 0, 0};
static const int dc[4] = {0, 0, -1, 1};

/* Return how many '#' cells have no '#' among their 4 neighbours (up, down, left, right).
   Cells outside the map (n rows, m columns) do not count as neighbours. */
int count_lone(int n, int m) {
    /* TODO: your code here */
    return 0;
}

/* Return how many '#' cells are in the first or last row or the first or last column. */
int count_border(int n, int m) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++) scanf("%501s", g[r]);
    printf("%d %d\n", count_lone(n, m), count_border(n, m));
    return 0;
}
