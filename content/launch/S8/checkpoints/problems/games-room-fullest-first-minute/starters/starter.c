#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* starts[i] and ends[i] are visit i. Returns the largest number inside and writes its first minute. */
int fullest(int n, int* starts, int* ends, int* first_minute) {
    /* TODO: your code here */
    *first_minute = 0;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
