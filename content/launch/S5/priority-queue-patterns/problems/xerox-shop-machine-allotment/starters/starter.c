#include <stdio.h>
#include <stdlib.h>

/* Job j (0-based) arrives at minute arrive[j] and needs dur[j] minutes on one of the machines 1..m.
   Serve jobs by arrival minute (ties: smaller job number); a job takes the free machine with the
   smallest number, or else waits for the machine that frees first (ties: smaller number).
   Write the total waiting minutes, the minute the last job ends and the machine with the most jobs
   (smallest on ties). C has no priority queue: write small min-heaps by hand. */
void run_shop(int m, long long *arrive, const long long *dur, int n, long long *total_wait, long long *last_end, int *busiest) {
    /* TODO: your code here */
    *total_wait = 0;
    *last_end = 0;
    *busiest = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
