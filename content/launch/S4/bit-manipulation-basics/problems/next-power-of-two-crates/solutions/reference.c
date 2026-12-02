#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int t = 0; t < q; t++) {
        long long x; /* up to 10^18 < 2^60 */
        scanf("%lld", &x);
        if ((x & (x - 1)) == 0) {
            puts("YES");
        } else {
            /* Double p until it passes x. p stays at most 2^60, so it never overflows. */
            long long p = 1;
            while (p <= x) p <<= 1;
            printf("%lld\n", p);
        }
    }
    return 0;
}
