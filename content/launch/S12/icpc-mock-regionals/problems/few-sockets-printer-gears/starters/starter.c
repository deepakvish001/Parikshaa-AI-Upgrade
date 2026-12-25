#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? 1 : a > b ? -1 : 0;
}

/* printers holds t, c, r for each printer. Returns the smallest minute with m gears. */
long long earliest_minute(int n, const long long* printers, int k, long long m) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
