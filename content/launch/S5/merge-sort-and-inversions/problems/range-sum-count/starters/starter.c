#include <stdio.h>
#include <stdlib.h>

static long long *tmp; /* one shared buffer for every merge */

/* Sort p[lo..hi] (merge sort) and return the number of pairs i < j inside it with L <= p[j] - p[i] <= R.
   Prefix sums reach 2 * 10^14 and the count passes 2^31, so use long long. */
long long sort_count(long long *p, int lo, int hi, long long L, long long R) {
    /* TODO: your code here */
    return 0;
}

/* Return how many stretches of days have a total profit between L and R (both included). */
long long count_range_sums(const long long *a, int n, long long L, long long R) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
