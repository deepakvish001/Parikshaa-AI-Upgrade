#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int k = 0; k < q; k++) {
        unsigned long long x;
        int l, r;
        scanf("%llu %d %d", &x, &l, &r);
        /* r - l + 1 can be 63, and 1LL << 63 overflows a signed long long, so the mask is unsigned. */
        unsigned long long mask = ((1ULL << (r - l + 1)) - 1) << l;
        printf("%llu\n", x ^ mask);
    }
    return 0;
}
