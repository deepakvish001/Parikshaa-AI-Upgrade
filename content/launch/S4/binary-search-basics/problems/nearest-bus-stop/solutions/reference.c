#include <stdio.h>

static long long a[100000];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int k = 0; k < q; k++) {
        long long p;
        scanf("%lld", &p);
        /* lowerBound: the first index i with a[i] >= p, or n when every stop is left of p. */
        int lo = 0, hi = n - 1, i = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= p) { i = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        /* Nearest is a[i - 1] or a[i]; on a tie the left one (smaller position) wins. */
        long long ans;
        if (i == n || (i > 0 && p - a[i - 1] <= a[i] - p)) ans = a[i - 1];
        else ans = a[i];
        printf("%lld\n", ans);
    }
    return 0;
}
