#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int k = 0; k < q; k++) {
        long long a, b; /* both < 2^63 */
        scanf("%lld %lld", &a, &b);
        /* A bit of a ^ b is 1 exactly where a and b differ. */
        unsigned long long x = (unsigned long long)(a ^ b);
        int d = __builtin_popcountll(x);
        int j = x == 0 ? -1 : __builtin_ctzll(x); /* ctzll(0) is undefined */
        printf("%d %d\n", d, j);
    }
    return 0;
}
