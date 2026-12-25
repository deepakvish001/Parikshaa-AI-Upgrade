#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cut(const void* x, const void* y) {
    const int* a = x;
    const int* b = y;
    return (a[0] > b[0]) - (a[0] < b[0]);
}

/* d[i], c[i]: minutes and cut-off of lot i+1. Returns the earliest finish of all lots, or -1. */
int finish_both(int n, const int* d, const int* c) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
