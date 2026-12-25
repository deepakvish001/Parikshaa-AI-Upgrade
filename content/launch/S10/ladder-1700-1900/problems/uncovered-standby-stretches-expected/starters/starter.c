#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static long long power(long long b, long long e) {
    long long out = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) out = out * b % M;
    return out;
}

static int by_day(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* pilots holds l, r, p of each booking, one after the other. */
long long expected_stretches(int days, int n, const int* pilots) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
