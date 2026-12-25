#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long x, long long y) {
    while (y != 0) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

static int by_value(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

/* n scouts in a circle, a[0..m-1] is the card. Return how many scouts ever hold the baton. */
long long holders(long long n, int m, const long long* a) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
