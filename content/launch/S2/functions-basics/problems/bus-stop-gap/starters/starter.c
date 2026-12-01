#include <stdio.h>

/* Return the distance between markers x and y. It is never negative.
   Write the if yourself: do not use abs(). The answer can be 4 * 10^9, so it is long long. */
long long abs_diff(long long x, long long y) {
    /* TODO: your code here */
    return 0;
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
