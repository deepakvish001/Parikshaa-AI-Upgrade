#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_marks(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int lower_mark(const long long* marks, int size, long long key) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (marks[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Return the number of different believed tales modulo 1000000007. */
long long count_tales(int d, int n, const int* p) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
