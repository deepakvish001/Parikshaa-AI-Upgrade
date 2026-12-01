#include <stdio.h>

static int a[50000]; /* line p of the register is a[p - 1] */

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) {
        int x;
        scanf("%d", &x);
        /* Part 1, doubling: look at lines 1, 2, 4, 8, ... until a number >= x or the line is past n. */
        int looks = 0;
        int p = 1;
        while (p <= n) {
            looks++;
            if (a[p - 1] >= x) break;
            p *= 2;
        }
        /* Part 2, the plain search on lines p / 2 + 1 .. min(p, n), exactly as the statement writes it. */
        int lo = p / 2 + 1, hi = p < n ? p : n;
        int pos = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            looks++;
            if (a[mid - 1] == x) {
                pos = mid;
                break;
            }
            if (a[mid - 1] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        printf("%d %d\n", pos, looks);
    }
    return 0;
}
