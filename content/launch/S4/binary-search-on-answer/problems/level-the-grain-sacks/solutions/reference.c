#include <stdio.h>
#include <stdlib.h>

/* Can every sack end with at most x kilos? Walk from the back wall to the door. */
static int can_level(const long long *a, int n, long long x) {
    long long carry = 0;   /* kilos that must be poured from sack i into sack i - 1 */
    for (int i = n - 1; i >= 1; i--) {
        long long v = a[i] + carry;
        carry = v > x ? v - x : 0;
    }
    return a[0] + carry <= x;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long hi = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        if (a[i] > hi) hi = a[i];   /* making no move already works */
    }
    long long lo = 0, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (can_level(a, n, mid)) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    free(a);
    return 0;
}
