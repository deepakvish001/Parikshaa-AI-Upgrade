#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long x, long long y) {
    while (y) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

/* Smallest n with p/q = m / b^n for a whole m, or -1. */
int levels_needed(long long p, long long q, long long b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
