#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long power(long long b, long long e, long long p) {
    long long r = 1 % p;
    for (; e > 0; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

static int *keys, *vals;
static unsigned mask;
static long long modulus, step_size, back;

unsigned slot(long long y) {
    unsigned h = (unsigned)(((unsigned long long)y * 0x9E3779B1ULL) >> 7) & mask;
    while (keys[h] != 0 && keys[h] != (int)y) h = (h + 1) & mask;
    return h;
}

long long log_of(long long y) {
    for (long long giant = 0;; giant++) {
        unsigned h = slot(y);
        if (keys[h] != 0) return giant * step_size + vals[h];
        y = y * back % modulus;
    }
}

/* Mark i is the pair s[i], t[i]. Returns the number after T nights. */
long long dial_after(long long p, long long a, long long x, long long T, int k, const int* s, const int* t) {
    /* TODO: your code here */
    return x;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
