#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int t = 0; t < q; t++) {
        int w;
        long long u;
        scanf("%d %lld", &w, &u);
        /* 1LL, not 1: with w = 32, the int shift 1 << 32 is undefined behaviour. */
        long long full = (1LL << w) - 1;
        long long s;
        /* The sign bit is bit w - 1 (bits are numbered from 0). */
        if ((u >> (w - 1)) & 1) s = u - (1LL << w);
        else s = u;
        /* XOR with w ones flips exactly the w bits of the pattern. */
        long long v = u ^ full;
        printf("%lld %lld\n", s, v);
    }
    return 0;
}
