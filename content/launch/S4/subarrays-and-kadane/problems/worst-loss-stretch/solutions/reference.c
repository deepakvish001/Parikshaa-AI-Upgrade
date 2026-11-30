#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Kadane for the smallest total: cur = smallest total of a stretch ending today.
       Totals reach -2 * 10^14, so long long. worst starts at day 1 alone, not at 0. */
    long long x;
    scanf("%lld", &x);
    long long cur = x, worst = x;
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        if (cur > 0) {
            cur = x; /* a profit so far only softens the loss: start fresh */
        } else {
            cur += x; /* carry the earlier days */
        }
        if (cur < worst) worst = cur;
    }
    printf("%lld\n", worst);
    return 0;
}
