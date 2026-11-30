#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* (a) Pick: every positive score, or the best single round if none is positive.
       (b) Block: Kadane, start fresh or extend. Totals reach 2 * 10^14, so long long. */
    long long x;
    scanf("%lld", &x);
    long long posSum = x > 0 ? x : 0;
    long long top = x, cur = x, best = x;
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        if (x > 0) posSum += x;
        if (x > top) top = x;
        cur = (cur + x > x) ? cur + x : x; /* start fresh or extend */
        if (cur > best) best = cur;
    }
    long long pick = top > 0 ? posSum : top;
    printf("%lld %lld\n", pick, best);
    return 0;
}
