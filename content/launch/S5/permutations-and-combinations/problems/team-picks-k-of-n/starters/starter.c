#include <stdio.h>

/* Write the C(n, k) lines here (at most 24310 lines of at most 40 characters). */
static char lines[24310 * 41 + 64];
static int len = 0;
static int cur[17];
static int n, k;

/* cur[0 .. size - 1] holds the players picked so far, in increasing order; the next pick is start or later.
   When size == k, write one line into lines. Stop a pick early if too few players are left.
   Return how many teams this call lists. */
int pick_teams(int start, int size) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
