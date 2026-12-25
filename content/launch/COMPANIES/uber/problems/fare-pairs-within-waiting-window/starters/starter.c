#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_minute(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

/* Returns the number of pairs that can share a bill. */
long long count_pairs(const int* t, const int* f, int n, int m, int w) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
