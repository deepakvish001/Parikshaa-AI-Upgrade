#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

void plan_reading(long long limit, int n, const int* read, const int* solve, long long best[3]) {
    /* TODO: your code here */
    best[0] = best[1] = best[2] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
