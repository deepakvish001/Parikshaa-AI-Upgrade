#include <stdio.h>
#include <stdlib.h>

/* Job i arrives at A[i], runs for D[i] and has priority P[i] (bigger is more urgent).
   Fill done[0..n-1] with the run order (ids from 1) and return the total waiting time.
   When the server is free it runs the waiting job with the highest priority, then the earliest
   arrival, then the smallest id; if nobody is waiting it sits idle until the next arrival.
   Suggested: sort ids by arrival with qsort, and a heap of the jobs that have arrived. */
static long long *A, *D;
static int *P;

long long run_order(int n, int *done) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
