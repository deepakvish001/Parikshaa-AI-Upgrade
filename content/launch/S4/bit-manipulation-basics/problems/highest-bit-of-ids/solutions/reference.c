#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int k = 0; k < q; k++) {
        long long x; /* x < 2^63 fits in a signed 64-bit long long */
        scanf("%lld", &x);
        /* clzll counts the zeros above the top 1 in 64 bits; clzll(0) is undefined. */
        int w = x == 0 ? 0 : 64 - __builtin_clzll((unsigned long long)x);
        printf("%d %d\n", w - 1, w);
    }
    return 0;
}
