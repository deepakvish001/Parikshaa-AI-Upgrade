#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cut(const void* x, const void* y) {
    const int* a = x;
    const int* b = y;
    return (a[0] > b[0]) - (a[0] < b[0]);
}

/* Writes into answer the smallest promise for each x, or -1. */
void promise_times(int n, const int* d, const int* c, int q, const int* xs, long long* answer) {
    /* TODO: your code here */
    for (int j = 0; j < q; j++) answer[j] = -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
