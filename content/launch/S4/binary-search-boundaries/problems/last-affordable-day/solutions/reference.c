#include <stdio.h>

static int p[50000];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    for (int k = 0; k < q; k++) {
        int b;
        scanf("%d", &b);
        /* Last true: the last index with p[mid] <= b. -1 means even day 1 is too costly. */
        int ans = -1;
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (p[mid] <= b) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        printf("%d\n", ans + 1);
    }
    return 0;
}
