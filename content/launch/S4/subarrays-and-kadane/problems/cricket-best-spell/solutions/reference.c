#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* cur = best total of a block ending on the current over, s = its first over.
       Totals reach 2 * 10^14, so long long. The best starts at over 1 alone, not at 0. */
    long long x;
    scanf("%lld", &x);
    long long cur = x, best = x;
    int s = 1, bl = 1, br = 1;
    for (int i = 2; i <= n; i++) {
        scanf("%lld", &x);
        if (cur < 0) {
            /* start fresh at over i, and move s too */
            cur = x;
            s = i;
        } else {
            /* cur >= 0: carrying on never hurts, and on a 0 it keeps the earlier start */
            cur += x;
        }
        if (cur > best) { /* strictly larger: on a tie the earlier block stays */
            best = cur;
            bl = s;
            br = i;
        }
    }
    printf("%lld %d %d\n", best, bl, br);
    return 0;
}
