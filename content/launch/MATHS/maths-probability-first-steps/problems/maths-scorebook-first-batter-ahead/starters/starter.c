#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

static int below(const int* b, int m, int v) {
    return 0;
}

/* Writes p and q in lowest terms and returns 1, or returns 0 if no pair has total at least T. */
int ahead_chance(int T, const int* a, int n, int* b, int m, long long* p, long long* q) {
    /* TODO: your code here */
    *p = 0;
    *q = 1;
    return 1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
