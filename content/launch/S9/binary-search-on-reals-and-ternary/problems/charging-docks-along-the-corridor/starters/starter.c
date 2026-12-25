#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    double right, left;
} Span;

static int by_right(const void* a, const void* b) {
    double p = ((const Span*)a)->right, q = ((const Span*)b)->right;
    return (p > q) - (p < q);
}

/* Returns the smallest range. */
double min_range(const int* x, const int* y, int n, int k) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
