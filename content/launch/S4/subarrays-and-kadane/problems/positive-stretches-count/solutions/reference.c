#include <stdio.h>

static long long pre[4001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Days are 1-based: pre[i] = r[1] + ... + r[i], pre[0] = 0. Up to 4 * 10^12, so long long. */
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    /* The stretch of days lo..hi totals pre[hi] - pre[lo - 1]. Try every pair lo <= hi once. */
    long long count = 0;
    for (int lo = 1; lo <= n; lo++) {
        long long base = pre[lo - 1];
        for (int hi = lo; hi <= n; hi++) {
            if (pre[hi] - base > 0) count++; /* strictly positive: 0 is not good */
        }
    }
    printf("%lld\n", count);
    return 0;
}
