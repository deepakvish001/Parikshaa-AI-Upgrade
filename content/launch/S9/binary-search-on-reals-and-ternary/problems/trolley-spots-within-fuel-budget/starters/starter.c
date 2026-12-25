#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long cost(long long x, const int* pos, const int* reach, const int* rate, int n) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long far = llabs(x - pos[i]) - reach[i];
        if (far > 0) total += rate[i] * far;
    }
    return total;
}

/* Returns the length of the affordable positions, or -1. */
double good_stretch(const int* pos, const int* reach, const int* rate, int n, long long budget) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
