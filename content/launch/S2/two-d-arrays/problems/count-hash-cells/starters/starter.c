#include <stdio.h>

static char g[500][502];

/* Return the number of '#' cells in the grid g (n rows, m columns). */
int count_hash(int n, int m) {
    int total = 0;
    /* TODO: your code here */
    return total;
}

/* Return the row (counting from 1) with the most '#' cells; on a tie, the first such row. */
int best_row(int n, int m) {
    int best = 0;
    /* TODO: your code here */
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++) scanf("%501s", g[r]);
    printf("%d %d\n", count_hash(n, m), best_row(n, m));
    return 0;
}
