#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* Returns the worst rank possible when at most k pending deals are confirmed. */
int worst_rank(int s, long long p, int k, int m, const int* solved, const long long* pen, const int* start, int* add) {
    /* TODO: your code here */
    return 1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
