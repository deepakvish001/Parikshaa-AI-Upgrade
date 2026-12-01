#include <stdio.h>
#include <stdlib.h>

static char s[500005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d %s", &n, s);
        int lo = 0, hi = n - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (s[mid] == 'B') {
                ans = mid; /* the first B is here or to the left */
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        printf("%d\n", ans >= 0 ? ans + 1 : -1);
    }
    return 0;
}
