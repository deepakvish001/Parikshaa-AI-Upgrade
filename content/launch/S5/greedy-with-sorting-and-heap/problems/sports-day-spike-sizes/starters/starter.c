#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long lo, hi;
} Runner;

/* Runner i can wear any pair with w[i].lo <= size <= w[i].hi. sizes[j] is the size of pair j.
   Each runner gets at most one pair, and each pair goes to at most one runner.
   Return the largest number of runners who get spikes.
   C has no priority queue: write a small min-heap of long long values. */
int most_runners(Runner *w, int n, long long *sizes, int m) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
