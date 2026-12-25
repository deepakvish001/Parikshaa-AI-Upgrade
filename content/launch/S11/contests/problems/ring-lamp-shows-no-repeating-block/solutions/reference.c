#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long M = 1000000007;

static long long lucas(long long m) {
    long long a = 0, b = 1;
    for (int bit = 62; bit >= 0; bit--) {
        long long c = a * ((2 * b - a + M) % M) % M, d = (a * a + b * b) % M;
        a = c;
        b = d;
        if ((m >> bit) & 1) {
            a = d;
            b = (c + d) % M;
        }
    }
    return (2 * b - a + M) % M;
}
/* Returns the number of safe shows that are not dull, modulo M. */
long long count_shows(int n) {
    int block[1024], sign[1024];
    int have = 1;
    block[0] = 1;
    sign[0] = 1;
    int rest = n;
    for (int p = 2; rest > 1; p++) {
        if ((long long)p * p > rest) p = rest;
        if (rest % p != 0) continue;
        while (rest % p == 0) rest /= p;
        for (int i = 0; i < have; i++) {
            block[have + i] = block[i] * p;
            sign[have + i] = -sign[i];
        }
        have *= 2;
    }
    long long total = 0;
    for (int i = 0; i < have; i++) total = (total + sign[i] * lucas(n / block[i]) + M) % M;
    long long inverse = 1, base = n % M;
    for (long long e = M - 2; e; e >>= 1) {
        if (e & 1) inverse = inverse * base % M;
        base = base * base % M;
    }
    return total * inverse % M;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        printf("%lld\n", count_shows(n));
    }
    return 0;
}
