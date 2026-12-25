#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int at_most(const long long* a, int n, long long x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int fewest_protests(long long score, long long gain, int place, int n, const int* marks, const int* drops) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
