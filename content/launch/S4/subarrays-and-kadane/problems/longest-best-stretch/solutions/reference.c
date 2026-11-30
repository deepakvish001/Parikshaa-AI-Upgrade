#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Kadane with lengths. Extend while the running total is >= 0; on an equal best keep the
       longer block. Totals reach 2 * 10^14, so long long. */
    long long x;
    scanf("%lld", &x);
    long long cur = x, best = x;
    int curLen = 1, bestLen = 1;
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        if (cur >= 0) {
            cur += x;
            curLen++;
        } else {
            cur = x;
            curLen = 1;
        }
        if (cur > best || (cur == best && curLen > bestLen)) {
            best = cur;
            bestLen = curLen;
        }
    }
    printf("%lld %d\n", best, bestLen);
    return 0;
}
