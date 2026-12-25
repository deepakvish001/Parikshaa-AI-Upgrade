#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_ratio(const void* x, const void* y) {
    const long long* a = (const long long*)x;
    const long long* b = (const long long*)y;
    long long left = a[0] * b[1], right = b[0] * a[1];
    return (left > right) - (left < right);
}

/* boats[i] = {t, d, p}. Return the smallest total. May reorder boats. */
long long least_loss(int n, long long (*boats)[3]) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
