#include <stdio.h>

static int a[50000];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) {
        int x;
        scanf("%d", &x);
        /* First true: the first index with a[mid] >= x. n means "every room is below x". */
        int first = n;
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) {
                first = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        if (first == n || a[first] != x) {
            printf("-1 -1\n");
            continue;
        }
        /* Last true: the last index with a[mid] <= x. It exists, because a[first] == x. */
        int last = -1;
        lo = 0;
        hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= x) {
                last = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        printf("%d %d\n", first + 1, last + 1);
    }
    return 0;
}
