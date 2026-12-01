#include <stdio.h>
#include <string.h>

/* Write the colourings here (at most 78732 lines of at most 11 characters). */
static char lines[78732 * 11 + 64];
static int len = 0;
static char colours[8], pattern[16], cur[16];
static int n, c;

/* cur[0 .. pos - 1] holds the colours of stalls 0 .. pos - 1, already checked.
   Try every allowed colour on stall pos, in the given order, and skip a colour that clashes.
   When pos == n, write cur and a newline into lines.
   Return how many colourings this call lists. */
int paint_from(int pos) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
