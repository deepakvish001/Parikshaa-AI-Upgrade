#include <stdio.h>
#include <string.h>

static const int DI[4] = {-1, 1, 0, 0}; /* up, down, left, right: side neighbours only */
static const int DJ[4] = {0, 0, -1, 1};
static char grid[6][8];
static char word[16];
static int rows, cols, wlen, have[26];

/* Can word[k..] be traced starting at cell (i, j)? Cells on the trail so far hold '#'.
   Mark (i, j) with '#' before you go to a neighbour, and put its letter back afterwards. */
int trace_from(int k, int i, int j) {
    /* TODO: your code here */
    return 0;
}

/* have[x] is how many times letter 'a' + x is in the grid. Try every start cell with trace_from. */
int has_trail(void) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
