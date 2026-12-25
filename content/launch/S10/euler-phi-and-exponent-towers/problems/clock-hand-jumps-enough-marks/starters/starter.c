#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_divisor(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* out[j] = how many jumps light at least need[j] marks. */
void count_jumps(long long n, int q, const long long* need, long long* out) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
