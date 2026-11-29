#include <stdio.h>

static char g[500][502];

/* Every cell of every row: count the trees. */
int count_hash(int n, int m) {
    int total = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++)
            if (g[r][c] == '#') total++;
    return total;
}

/* best_count starts at -1, so row 0 always becomes the first best. Strict > keeps the first row on a tie. */
int best_row(int n, int m) {
    int best = 0;
    int best_count = -1;
    for (int r = 0; r < n; r++) {
        int cnt = 0;
        for (int c = 0; c < m; c++)
            if (g[r][c] == '#') cnt++;
        if (cnt > best_count) {
            best_count = cnt;
            best = r;
        }
    }
    return best + 1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++) scanf("%501s", g[r]);
    printf("%d %d\n", count_hash(n, m), best_row(n, m));
    return 0;
}
