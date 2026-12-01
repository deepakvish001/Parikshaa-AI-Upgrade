#include <stdio.h>
#include <string.h>

static int cols[9][5], col_len[9], result_col[9], ncols;
static int val[26], used[10], lead[26], letters[10], nletters;
static long long cnt;
static char best[11];

/* Work on column col (0 = the rightmost): give digits to its addend letters from index k on,
   then check its result letter and move on with the carry. At the end count a solution if carry is 0. */
void solve_column(int col, int k, int col_sum, int carry) {
    /* TODO: your code here */
}

/* Return the number of solutions; best gets the smallest digit string (letters in alphabetical order). */
long long solve_puzzle(const char *puzzle) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
