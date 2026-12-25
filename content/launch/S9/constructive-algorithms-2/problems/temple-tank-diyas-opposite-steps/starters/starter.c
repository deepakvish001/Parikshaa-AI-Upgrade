#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* spot_of;

static int by_spot(const void* x, const void* y) {
    int i = *(const int*)x, j = *(const int*)y;
    if (spot_of[i] != spot_of[j]) return spot_of[i] < spot_of[j] ? -1 : 1;
    return i < j ? -1 : i > j;
}

static int by_value(const void* x, const void* y) {
    int i = *(const int*)x, j = *(const int*)y;
    return i < j ? -1 : i > j;
}

/* Write the lines of a plan into pi, pj, ps and return their number, or -1 if the pattern cannot be made. */
int diya_moves(int n, int m, const int* a, const int* b, int* pi, int* pj, long long* ps) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
