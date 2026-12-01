#include <stdio.h>

static long long h[50001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Markers are 1-based: h[1..n]. */
    for (int i = 1; i <= n; i++) scanf("%lld", &h[i]);
    /* First marker i in 1..n-1 with h[i] > h[i + 1]; if none, the top is marker n. */
    int lo = 1, hi = n - 1, ans = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (h[mid] > h[mid + 1]) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%d\n", ans);
    return 0;
}
