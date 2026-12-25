#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long clamp_to(long long x, long long a, long long b) {
    return x < a ? a : x > b ? b : x;
}

long long best_final(long long start, long long low, long long high, int k, int n, const int* delta, int* first_missed) {
    /* TODO: your code here */
    *first_missed = 0;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
