#include <stdio.h>

int main(void) {
    long long s, d, t;
    if (scanf("%lld %lld %lld", &s, &d, &t) != 3) return 0;   /* the money now s, the daily saving d and the target t are already read (t up to 10^15) */

    /* yahan likho: count the days: while the money is below t, add d and count 1 day; then print the count (0 if s already reaches t) */

    return 0;
}
