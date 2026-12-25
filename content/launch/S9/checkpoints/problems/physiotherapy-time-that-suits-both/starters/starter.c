#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int l, r; } Period;
static int by_start(const void* x, const void* y) { return ((const Period*)x)->l - ((const Period*)y)->l; }

/* Write the number of useful blocks into *blocks and the earliest start into *earliest. */
void shared_slots(int k, int n, Period* a, int m, Period* b, int* blocks, int* earliest) {
    /* TODO: your code here */
    *blocks = 0;
    *earliest = -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
