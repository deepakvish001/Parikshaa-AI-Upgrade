#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int place(const long long* values, int size, long long v) {
    int lo = 0, hi = size - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}

/* balance[0] is day 1. Returns the number of good periods. */
long long surplus_stretches(int n, int L, const int* balance) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
