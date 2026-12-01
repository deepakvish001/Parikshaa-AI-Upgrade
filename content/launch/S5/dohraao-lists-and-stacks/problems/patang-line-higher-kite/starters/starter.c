#include <stdio.h>
#include <stdlib.h>

/* nxt and h are 1-based (index 0 unused); nxt[k] == 0 means kite k is the last one.
   Fill gap[1..n]: for kite k, how many links ahead the first strictly higher kite is, or 0. */
void higher_kite_gaps(int head, const int *nxt, const int *h, int n, int *gap) {
    /* TODO: your code here */
    for (int k = 1; k <= n; k++) gap[k] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
