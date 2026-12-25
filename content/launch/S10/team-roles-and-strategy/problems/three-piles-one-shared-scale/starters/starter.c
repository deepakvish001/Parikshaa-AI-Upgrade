#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long minutes, rate, inside;
} Block;

static int by_rate(const void* x, const void* y) {
    const Block* a = x;
    const Block* b = y;
    long long left = a->rate * b->minutes, right = b->rate * a->minutes;
    return (left < right) - (left > right);
}

/* d and w list the slips pile after pile, top slip first; size has the three pile sizes. */
long long least_fees(const int size[3], const int* d, const int* w) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
