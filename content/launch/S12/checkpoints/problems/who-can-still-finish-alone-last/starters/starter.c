#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

int possible_last(int n, long long u, const long long* v) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
