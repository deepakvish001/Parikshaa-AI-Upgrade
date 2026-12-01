#include <stdio.h>

int n, full;
int free_mask[12]; /* bit c of free_mask[r] is set when cell (r, c) is '.' */

/* Rows 0 .. row - 1 already hold a queen each. Bit c of cols / diag1 / diag2 is set when
   column c of this row is attacked. Return how many ways rows row .. n - 1 can be finished.
   Blocked cells do not stop attacks. */
long long count_placements(int row, int cols, int diag1, int diag2) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
