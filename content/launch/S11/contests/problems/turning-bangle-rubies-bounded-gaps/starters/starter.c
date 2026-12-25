#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

long long power(long long x, long long e) {
    long long r = 1;
    for (; e; e >>= 1, x = x * x % MOD)
        if (e & 1) r = r * x % MOD;
    return r;
}

/* Returns the number of designs modulo 998244353. */
long long count_bangles(int n, int m, int a, int b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
