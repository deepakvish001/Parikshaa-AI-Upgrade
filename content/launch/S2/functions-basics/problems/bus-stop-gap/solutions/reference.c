#include <stdio.h>

/* Distance between markers x and y: the bigger one minus the smaller one.
   long long, so a gap of 4 * 10^9 does not overflow. */
long long abs_diff(long long x, long long y) {
    long long d;
    if (x > y) {
        d = x - y;
    } else {
        d = y - x;
    }
    return d;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x, y;
        scanf("%lld %lld", &x, &y);
        printf("%lld\n", abs_diff(x, y));
    }
    return 0;
}
