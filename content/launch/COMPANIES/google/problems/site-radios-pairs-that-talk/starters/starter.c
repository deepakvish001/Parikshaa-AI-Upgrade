#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_value(const void* a, const void* b) {
    long long u = *(const long long*)a, v = *(const long long*)b;
    return u < v ? -1 : u > v;
}

long long count_pairs(int n, int d, const int* x, const int* r) {
    // TODO: your code here
    return 0;
}

int main(void) {
    // read the input, solve, print
    return 0;
}
