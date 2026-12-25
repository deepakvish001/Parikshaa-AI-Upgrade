#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long power(long long base, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return r;
}

// a[0..n-1] are the chances in percent. Return the expected pulls mod 998244353.
long long expected_pulls(int n, const int* a) {
    // TODO: your code here
    return 0;
}

int main(void) {
    // read the input, solve, print
    return 0;
}
