#include <stdio.h>
#include <stdlib.h>

/* Shop j has len[j] sorted prices, stored at price[start[j]], price[start[j] + 1], ...
   Write lo, hi and count: the narrowest band [lo, hi] that holds a price from every shop
   (the smallest lo on ties), and how many different lo give that same narrowest width.
   C has no priority queue: write a small min-heap of (price, shop) pairs. */
void narrowest_band(const long long *price, const int *start, const int *len, int k, long long *lo, long long *hi, int *count) {
    /* TODO: your code here */
    *lo = 0;
    *hi = 0;
    *count = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
