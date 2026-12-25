#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

typedef struct {
    long long w, s, q;
} State;

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

/* wire i joins bulbs u[i] and v[i], numbered from 1. */
int expected_bill(int n, const int* a, const int* u, const int* v) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
