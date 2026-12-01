#include <stdio.h>

static int a[100000];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        /* a[i] <= last is false on the part that moved to the front and true from the smallest number on.
           First true is the index of the smallest number, which is the number of turns k. */
        int last = a[n - 1];
        int ans = n - 1;
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= last) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        printf("%d\n", ans);
    }
    return 0;
}
