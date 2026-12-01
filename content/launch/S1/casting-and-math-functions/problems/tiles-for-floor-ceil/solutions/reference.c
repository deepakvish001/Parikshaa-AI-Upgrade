#include <stdio.h>

int main(void) {
    long long W, H, s;
    if (scanf("%lld %lld %lld", &W, &H, &s) != 3) return 0;
    long long cols = (W + s - 1) / s;     /* ceil: a part of a tile still needs a whole tile */
    long long rows = (H + s - 1) / s;
    long long total = cols * rows;        /* up to 10^12, so it needs 64 bits */
    printf("%lld\n", total);
    return 0;
}
