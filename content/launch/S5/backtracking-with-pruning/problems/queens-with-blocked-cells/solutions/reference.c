#include <stdio.h>

int n, full;
int free_mask[12]; /* bit c of free_mask[r] is set when cell (r, c) is '.' */

/* Rows 0 .. row - 1 already hold a queen each. Bit c of cols is set when column c is taken;
   bit c of diag1 / diag2 is set when an earlier queen attacks (row, c) along a diagonal.
   Return how many ways rows row .. n - 1 can be finished. */
long long count_placements(int row, int cols, int diag1, int diag2) {
    if (row == n) return 1;
    long long total = 0;
    /* Open columns: the cell is free and no earlier queen attacks it (blocked cells do not stop attacks). */
    int avail = free_mask[row] & ~(cols | diag1 | diag2);
    while (avail) {
        int bit = avail & -avail; /* the lowest open column */
        avail ^= bit;
        total += count_placements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1);
    }
    return total;
}

int main(void) {
    char line[16];
    if (scanf("%d", &n) != 1) return 0;
    full = (1 << n) - 1;
    for (int r = 0; r < n; r++) {
        scanf("%15s", line);
        free_mask[r] = 0;
        for (int c = 0; c < n; c++)
            if (line[c] == '.') free_mask[r] |= 1 << c;
    }
    printf("%lld\n", count_placements(0, 0, 0, 0));
    return 0;
}
