#include <stdio.h>

int r, c;
int row_need[5], col_need[5], row_sum[5], col_sum[5];

static int max3(int a, int b, int x) { int m = a > b ? a : b; return m > x ? m : x; }
static int min3(int a, int b, int x) { int m = a < b ? a : b; return m < x ? m : x; }

int fill(int cell) {
    /* Slots 0..cell-1 (row by row) are filled. Count the ways to fill the rest. */
    if (cell == r * c) return 1;
    int i = cell / c, j = cell % c;
    int kr = c - 1 - j, kc = r - 1 - i; /* empty slots left after this one */
    /* The rest of a row holds between kr and 9 * kr pieces: that bounds this slot. */
    int lo = max3(1, row_need[i] - row_sum[i] - 9 * kr, col_need[j] - col_sum[j] - 9 * kc);
    int hi = min3(9, row_need[i] - row_sum[i] - kr, col_need[j] - col_sum[j] - kc);
    int total = 0;
    for (int d = lo; d <= hi; d++) {
        row_sum[i] += d;
        col_sum[j] += d;
        total += fill(cell + 1);
        row_sum[i] -= d;
        col_sum[j] -= d;
    }
    return total;
}

int main(void) {
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%d", &row_need[i]);
    for (int j = 0; j < c; j++) scanf("%d", &col_need[j]);
    printf("%d\n", fill(0));
    return 0;
}
