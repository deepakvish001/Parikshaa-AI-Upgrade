#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long gcd_of(long long a, long long b) {
    while (b) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long inverse_of(long long a, long long m) {
    long long old = a % m, cur = m, x = 1, y = 0;
    while (cur) {
        long long q = old / cur, r = old - q * cur, z = x - q * y;
        old = cur, cur = r, x = y, y = z;
    }
    return ((x % m) + m) % m;
}

/* Returns the earliest handover minute, or -1. */
long long first_handover(long long s, long long a, long long t, long long b, long long d) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
