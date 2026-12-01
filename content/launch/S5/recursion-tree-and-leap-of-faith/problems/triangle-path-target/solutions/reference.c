#include <stdio.h>

int tri[18][18];
int last_row;

/* need is what the numbers from this cell to the bottom must add up to. */
long long ways(int row, int col, int need) {
    int left_over = need - tri[row][col];
    /* Base case: the bottom row. The path ends here, so it counts only if nothing is left over. */
    if (row == last_row) return left_over == 0 ? 1 : 0;
    /* Leap of faith: each call counts the paths from one lower neighbour that use up left_over. */
    return ways(row + 1, col, left_over) + ways(row + 1, col + 1, left_over);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int r, s;
        scanf("%d %d", &r, &s);
        for (int i = 0; i < r; i++)
            for (int j = 0; j <= i; j++) scanf("%d", &tri[i][j]);
        last_row = r - 1;
        printf("%lld\n", ways(0, 0, s));
    }
    return 0;
}
