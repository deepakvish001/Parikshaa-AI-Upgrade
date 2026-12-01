#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long arrive, need;
} Request;

/* Request i arrives at minute q[i].arrive and needs q[i].need minutes of work.
   The clerk may pause a request at any moment and switch to another one.
   Return the smallest possible sum of the finishing minutes of all requests.
   C has no priority queue: write a small min-heap of long long values. */
long long smallest_total(Request *q, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
