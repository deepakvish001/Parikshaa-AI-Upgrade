#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* Writes the number of shapes into *shapes and the size of the most common one into *best. */
void count_shapes(int n, const int* p, int m, int* shapes, int* best) {
    /* TODO: your code here */
    *shapes = 0;
    *best = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
