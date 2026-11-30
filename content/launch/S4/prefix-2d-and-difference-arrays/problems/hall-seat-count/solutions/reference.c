#include <stdio.h>

/* P[i][j] = the free seats in rows 1..i and columns 1..j; row 0 and column 0 stay 0. */
static int P[1001][1001];
static char row[1002];

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 1; i <= n; i++) {
        scanf("%1001s", row);
        for (int j = 1; j <= m; j++) {
            int seat = row[j - 1] == '.' ? 1 : 0; /* count the free seats, not the taken ones */
            P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
        }
    }
    for (int k = 0; k < q; k++) {
        int r1, c1, r2, c2;
        scanf("%d %d %d %d", &r1, &c1, &r2, &c2);
        /* Up to (r2, c2), minus the rows before r1, minus the columns before c1, plus the corner. */
        printf("%d\n", P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]);
    }
    return 0;
}
