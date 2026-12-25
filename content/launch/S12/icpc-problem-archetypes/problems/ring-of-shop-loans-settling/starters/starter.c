#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? -1 : a > b;
}

static int rank_of(const long long* sorted, int n, long long v) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sorted[mid] < v) low = mid + 1;
        else high = mid;
    }
    return low + 1;
}

/* a has the n balances. Returns the number of moves (or -1); it can pass 64 bits. */
__int128 count_moves(int n, const long long* a) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
