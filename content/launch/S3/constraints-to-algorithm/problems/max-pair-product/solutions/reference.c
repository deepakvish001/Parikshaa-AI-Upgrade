#include <stdio.h>

/* Products reach 10^18 in size, so values and products are long long. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long x0, x1;
    if (scanf("%lld %lld", &x0, &x1) != 2) return 0;
    long long hi1 = x0 > x1 ? x0 : x1, hi2 = x0 > x1 ? x1 : x0;
    long long lo1 = hi2, lo2 = hi1;
    for (int i = 2; i < n; i++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        if (x > hi1) { hi2 = hi1; hi1 = x; }
        else if (x > hi2) hi2 = x;
        if (x < lo1) { lo2 = lo1; lo1 = x; }
        else if (x < lo2) lo2 = x;
    }
    long long p = hi1 * hi2, q = lo1 * lo2;
    printf("%lld\n", p > q ? p : q);
    return 0;
}
