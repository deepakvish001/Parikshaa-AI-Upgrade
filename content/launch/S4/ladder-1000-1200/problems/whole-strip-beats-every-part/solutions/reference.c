#include <stdio.h>

static long long a[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        long long total = 0;
        for (int i = 0; i < n; i++) {
            scanf("%lld", &a[i]);
            total += a[i];
        }
        /* Every block except the whole strip lies inside a[0..n-2] or inside a[1..n-1]. */
        long long best = a[0];
        for (int pass = 0; pass < 2; pass++) {
            int lo = pass == 0 ? 0 : 1, hi = pass == 0 ? n - 2 : n - 1;
            long long cur = 0;
            for (int i = lo; i <= hi; i++) {
                cur = (cur + a[i] > a[i]) ? cur + a[i] : a[i];
                if (cur > best) best = cur;
            }
        }
        puts(total > best ? "YES" : "NO");
    }
    return 0;
}
