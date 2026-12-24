#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_end(const void* a, const void* b) {
    int x = ((const int*)a)[1], y = ((const int*)b)[1];
    return (x > y) - (x < y);
}

long long best_fees(int n, int (*shows)[3], int g) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
