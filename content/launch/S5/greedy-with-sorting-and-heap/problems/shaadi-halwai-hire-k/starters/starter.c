#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long a, c;
} Halwai;

/* Halwai i arrives on day w[i].a and charges w[i].c. Hire exactly k of them.
   The cost is rent * (the latest arrival day among the hired) + (the sum of their fees).
   Return the smallest cost.
   C has no priority queue: write a small max-heap of long long values. */
long long least_cost(Halwai *w, int n, int k, long long rent) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
