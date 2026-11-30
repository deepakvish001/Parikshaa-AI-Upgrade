#include <stdio.h>
#include <stdlib.h>

/* Write the lines here (at most 6000 lines of at most 120 characters). */
static char lines[6000 * 121 + 64];
static int len = 0;
static int coins[10], cur[60];
static int m, k, curSize = 0;

/* coins is sorted. cur[0 .. curSize - 1] holds the coins given so far; left is what is still to pay.
   The next coin is coins[start] or a later one, and the same coin may be used again.
   When left == 0, write one line into lines. Return how many combinations this call lists. */
int find_combos(int start, int left) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
