#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_size(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a < b) - (a > b);
}

/* Returns the smallest number of minutes in which p patients can be moved. */
long long fewest_minutes(int n, int m, long long p, const int* c, const int* t) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
