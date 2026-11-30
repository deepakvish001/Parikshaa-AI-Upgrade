#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Kadane on the daily changes: cur = best profit of a trade that sells today.
       Not trading earns 0, so best starts at 0. */
    long long prev, x, best = 0, cur = 0;
    scanf("%lld", &prev);
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        long long d = x - prev;
        if (cur < 0) {
            cur = d; /* start fresh: buy yesterday instead */
        } else {
            cur += d; /* keep the same buy day */
        }
        if (cur > best) best = cur;
        prev = x;
    }
    printf("%lld\n", best);
    return 0;
}
