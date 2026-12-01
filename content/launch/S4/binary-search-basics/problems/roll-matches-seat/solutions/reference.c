#include <stdio.h>

static long long a[50001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Seats are 1-based: a[1..n]. */
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    /* a[i] - i never goes down. Find the first seat with a[i] - i >= 0 in [lo, hi]. */
    int lo = 1, hi = n, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] - mid >= 0) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    if (ans != -1 && a[ans] != ans) ans = -1;
    printf("%d\n", ans);
    return 0;
}
