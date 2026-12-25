#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

void typing_times(int n, const int* t, const int* a, int q, const int* l, const int* r, int* answers) {
    /* TODO: your code here */
    for (int j = 0; j < q; j++) answers[j] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
