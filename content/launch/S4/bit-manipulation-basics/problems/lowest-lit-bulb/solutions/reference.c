#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int k = 0; k < q; k++) {
        long long x; /* x < 2^63 fits in a signed 64-bit long long, and -x does not overflow */
        scanf("%lld", &x);
        /* -x is ~x + 1: the lowest 1 of x stays 1, every bit above it flips, so the AND keeps only that 1. */
        long long low = x & -x;
        /* ctzll counts the zeros below the lowest 1 of a 64-bit value. */
        int i = __builtin_ctzll((unsigned long long)x);
        printf("%lld %d\n", low, i);
    }
    return 0;
}
