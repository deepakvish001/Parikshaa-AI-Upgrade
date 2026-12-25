#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long p = *(const long long*)a, q = *(const long long*)b;
    return (p > q) - (p < q);
}

/* statement i has kind t[i] and number x[i]. Returns the count and writes the smallest number. */
long long open_lockers(long long top, int n, int k, const int* t, const int* x, long long* smallest) {
    /* TODO: your code here */
    *smallest = 0;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
