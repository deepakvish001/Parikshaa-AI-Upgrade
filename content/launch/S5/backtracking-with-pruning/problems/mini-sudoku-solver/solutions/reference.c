#include <stdio.h>
#include <string.h>

int grid[6][6];                            /* 0 for an empty cell, else the digit 1..6 */
int row_used[6], col_used[6], box_used[6]; /* bit d set when digit d is already used there */

/* Boxes are 2 rows by 3 columns. */
int box_of(int r, int c) { return (r / 2) * 2 + c / 3; }

int count_bits(int x) {
    int k = 0;
    while (x) { k += x & 1; x >>= 1; }
    return k;
}

void put(int r, int c, int d, int on) {
    int bit = 1 << d;
    grid[r][c] = on ? d : 0;
    row_used[r] ^= bit;
    col_used[c] ^= bit;
    box_used[box_of(r, c)] ^= bit;
}

/* left empty cells remain. Return 1 when the grid is complete (it is then left filled in). */
int fill_grid(int left) {
    if (left == 0) return 1;
    int best_r = -1, best_c = -1, best_count = 7;
    for (int r = 0; r < 6; r++)
        for (int c = 0; c < 6; c++)
            if (grid[r][c] == 0) {
                int used = row_used[r] | col_used[c] | box_used[box_of(r, c)];
                int count = 6 - count_bits(used >> 1);
                if (count < best_count) { best_r = r; best_c = c; best_count = count; }
            }
    if (best_count == 0) return 0;
    int r = best_r, c = best_c;
    int used = row_used[r] | col_used[c] | box_used[box_of(r, c)];
    for (int d = 1; d <= 6; d++) {
        if (used >> d & 1) continue;
        put(r, c, d, 1);
        if (fill_grid(left - 1)) return 1;
        put(r, c, d, 0);
    }
    return 0;
}

int main(void) {
    int t;
    char line[16];
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int left = 0;
        memset(row_used, 0, sizeof row_used);
        memset(col_used, 0, sizeof col_used);
        memset(box_used, 0, sizeof box_used);
        for (int r = 0; r < 6; r++) {
            if (scanf("%15s", line) != 1) return 0;
            for (int c = 0; c < 6; c++) {
                grid[r][c] = 0;
                if (line[c] == '.') left++;
                else put(r, c, line[c] - '0', 1);
            }
        }
        fill_grid(left);
        for (int r = 0; r < 6; r++) {
            for (int c = 0; c < 6; c++) putchar('0' + grid[r][c]);
            putchar('\n');
        }
    }
    return 0;
}
