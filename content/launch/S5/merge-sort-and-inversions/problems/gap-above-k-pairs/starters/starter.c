#include <stdio.h>
#include <stdlib.h>

static long long *tmp; /* one shared buffer for every merge */

/* Sort a[lo..hi] (merge sort) and return the number of pairs i < j inside it with a[i] - a[j] > k.
   a[j] + k can reach 3 * 10^9 and the count passes 2^31, so use long long. */
long long sort_count(long long *a, int lo, int hi, long long k) {
    /* TODO: your code here */
    return 0;
}

/* Return the number of pairs i < j of the whole array with a[i] - a[j] > k. */
long long count_drop_pairs(long long *a, int n, long long k) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
