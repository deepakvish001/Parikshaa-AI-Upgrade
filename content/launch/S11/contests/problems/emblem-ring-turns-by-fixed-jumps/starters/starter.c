#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MODV 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    b %= MODV;
    while (e > 0) {
        if (e & 1) r = r * b % MODV;
        b = b * b % MODV;
        e >>= 1;
    }
    return r;
}

long long distinct_badges(long long n, long long s, long long k) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
