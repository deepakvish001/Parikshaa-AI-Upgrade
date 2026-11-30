#include <stdio.h>

/* b = number of bits of n. depth = b + 1, calls = 2^(b+1) - 1 <= 2^61 - 1: long long. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        int bits = 0;
        for (long long m = n; m > 0; m /= 2) bits++;
        printf("%lld %d\n", (1LL << (bits + 1)) - 1, bits + 1);
    }
    return 0;
}
