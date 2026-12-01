#include <stdio.h>
#include <stdlib.h>

/* Three-way split of a[lo..hi] around v. Afterwards a[lo..*lt-1] < v, a[*lt..*gt] == v,
   a[*gt+1..hi] > v. */
void partition3(long long *a, int lo, int hi, long long v, int *lt_out, int *gt_out) {
    /* TODO: your code here */
    *lt_out = lo;
    *gt_out = hi;
}

/* Sort a[lo..hi]: random pivot, three-way split, recurse into the smaller block. */
void quick_sort3(long long *a, int lo, int hi) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
