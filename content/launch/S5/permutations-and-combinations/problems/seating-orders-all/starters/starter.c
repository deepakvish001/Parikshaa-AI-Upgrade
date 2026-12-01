#include <stdio.h>
#include <string.h>

/* Write the n! lines here (at most 40320 lines of at most 35 characters). */
static char lines[40320 * 36 + 64];
static int len = 0;
static char names[8][8];
static int used[8], cur[8];
static int n;

/* cur[0 .. depth - 1] holds the guests already seated; used[g] is 1 for them.
   Try every free guest on chair depth, in input order. When depth == n, write one line into lines.
   Return how many orders this call lists. */
int seat_all(int depth) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
