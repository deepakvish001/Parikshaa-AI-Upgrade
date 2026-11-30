#include <stdio.h>

static int n, found;
static int col_of[10], first[10], col_used[10], d1[19], d2[19];

int place_queens(int r) {
    /* Base case: a queen stands in every row, and each one was checked when it was placed. */
    if (r == n) {
        /* Columns are tried from left to right, so the first board found is the first in dictionary order. */
        if (!found) {
            for (int i = 0; i < n; i++) first[i] = col_of[i];
            found = 1;
        }
        return 1;
    }
    int ways = 0;
    for (int c = 0; c < n; c++) {
        /* Check at once: the column, the r + c diagonal, and the r - c diagonal (shifted by n - 1). */
        if (col_used[c] || d1[r + c] || d2[r - c + n - 1]) continue;
        col_of[r] = c;
        col_used[c] = d1[r + c] = d2[r - c + n - 1] = 1;
        ways += place_queens(r + 1);
        col_used[c] = d1[r + c] = d2[r - c + n - 1] = 0; /* backtrack */
    }
    return ways;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        scanf("%d", &n);
        found = 0;
        int count = place_queens(0);
        printf("%d\n", count);
        if (!found) {
            printf("none\n");
        } else {
            for (int r = 0; r < n; r++) printf("%d%c", first[r] + 1, r + 1 < n ? ' ' : '\n');
        }
    }
    return 0;
}
