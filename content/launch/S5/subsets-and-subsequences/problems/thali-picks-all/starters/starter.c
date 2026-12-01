#include <stdio.h>

/* Write the 2^n lines here (at most 4096 lines of at most 63 characters). */
static char lines[4096 * 64 + 64];
static int len = 0;
static int prices[12], cur[12];
static int n, budget, curSize = 0;

/* Dishes 0 .. i - 1 are decided and cur[0 .. curSize - 1] holds the taken ones; total is their cost.
   Skip dish i first, then take it. At i == n, write one line "count p1 p2 ..." into lines.
   Return how many thalis of this call have a total of at most budget. */
int list_thalis(int i, int total) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
