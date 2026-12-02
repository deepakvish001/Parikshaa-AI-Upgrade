#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, b, m;
        scanf("%lld %lld %lld", &a, &b, &m);
        /* a, b < 10^18, so a * b < 10^36. unsigned __int128 (a GCC extension) holds up to about
           3.4 * 10^38, so the product fits, and the remainder is below m, back in long long. */
        unsigned __int128 p = (unsigned __int128)a * (unsigned __int128)b;
        long long r = (long long)(p % (unsigned __int128)m);
        printf("%lld\n", r);
    }
    return 0;
}
