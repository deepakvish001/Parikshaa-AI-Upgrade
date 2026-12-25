#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1) {
        if (e & 1) result = result * base % 1000000007;
        base = base * base % 1000000007;
    }
    return result;
}

/* Sum over all k^n tickets of (number of places of p) squared, modulo 1000000007. */
long long total_prize(long long n, int k, const char* p) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
