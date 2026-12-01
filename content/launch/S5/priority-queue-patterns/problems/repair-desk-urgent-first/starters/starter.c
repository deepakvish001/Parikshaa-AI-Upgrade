#include <stdio.h>
#include <stdlib.h>

static long long *g_arrive, *g_need, *g_urg;

/* Phone j (0-based; its number is j + 1) arrives at minute g_arrive[j], needs g_need[j] minutes of work and
   has urgency g_urg[j]. The technician always works on the waiting phone that comes first: higher
   urgency, then earlier arrival, then smaller number; a more urgent arrival pauses the current repair.
   Write the phone numbers in the order they are finished into done, the total waiting minutes and the
   number of pauses. C has no priority queue: write a small heap by hand. */
void run_desk(int n, int *done, long long *total_wait, int *pauses) {
    /* TODO: your code here */
    *total_wait = 0;
    *pauses = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
