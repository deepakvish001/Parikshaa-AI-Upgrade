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

static int up(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

static long long fact[100005], inv[100005];

static long long choose(int x, int y) {
    return y >= 0 && y <= x ? fact[x] * inv[y] % M * inv[x - y] % M : 0;
}

int expected_prize(int n, int k, int* a) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
