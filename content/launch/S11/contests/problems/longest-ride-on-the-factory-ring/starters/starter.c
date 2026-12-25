#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int sum, pre, suf, best; } Arc;


/* p[i] is the start bay of nozzle i+1. changes[c] = {i, y}. Write one K per change into out. */
void longest_rides(int m, int n, const int* p, int q, int (*changes)[2], int* out) {
    /* TODO: your code here */
    for (int c = 0; c < q; c++) out[c] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
