#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_ratio(const void* p, const void* q) {
    const long long* x = (const long long*)p;
    const long long* y = (const long long*)q;
    long long left = x[0] * y[1], right = y[0] * x[1];
    return (left > right) - (left < right);
}

/* Returns the smallest finishing minute modulo 1000000007. */
long long last_minute(int n, const int* a, const int* b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
