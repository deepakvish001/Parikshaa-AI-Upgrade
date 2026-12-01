#include <stdio.h>

static long long prices[20];
static int n;

/* Lots 0 .. i - 1 are decided and total is the cost of the ones taken.
   Return how many ways to decide lots i .. n - 1 give a final total with low <= total <= high
   (the way that takes nothing at all is counted here; main must handle it).
   Totals can pass 2^31, so they are long long. */
long long count_window(int i, long long total, long long low, long long high) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
