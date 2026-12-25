#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int a, b, at;
} Boat;

static int by_wave_down(const void* x, const void* y) {
    return ((const Boat*)y)->a - ((const Boat*)x)->a;
}

static int by_wind(const void* x, const void* y) {
    return ((const Boat*)x)->b - ((const Boat*)y)->b;
}

static int kth(const int* tree, int n, int top, int k) {
    int pos = 0;
    for (int step = top; step; step /= 2)
        if (pos + step <= n && tree[pos + step] < k) {
            pos += step;
            k -= tree[pos];
        }
    return pos;
}

int most_hacks(long long h, long long budget, int n, const int* wave, const int* wind) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
