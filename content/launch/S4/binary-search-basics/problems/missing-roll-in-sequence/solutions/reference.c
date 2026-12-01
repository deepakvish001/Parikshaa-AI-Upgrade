#include <stdio.h>

static int a[100001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Places are 1-based: a[1..n]. */
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    /* Find the first place with a[i] != i; if none, the missing number is n + 1. */
    int lo = 1, hi = n, ans = n + 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] != mid) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%d\n", ans);
    return 0;
}
