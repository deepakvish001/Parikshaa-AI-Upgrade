#include <stdio.h>

static int n, found;
static int col_of[10], first[10], col_used[10], d1[19], d2[19];

/* Rows 0 .. r - 1 already have a queen: col_of[i] is its column, and col_used, d1 (index r + c) and
   d2 (index r - c + n - 1) mark the columns and diagonals they attack.
   Try every safe column c in row r, from left to right. When r == n, copy col_of into first if found is 0,
   and set found to 1.
   Return how many boards this call finds. */
int place_queens(int r) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
