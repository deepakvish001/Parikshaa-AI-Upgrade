#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    char *out = malloc((size_t)q * 24 + 1);
    size_t len = 0;
    while (q--) {
        long long k;
        scanf("%lld", &k);
        /* first i with a[i] - i - 1 >= k, or n */
        int lo = 0, hi = n - 1, ans = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] - mid - 1 >= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        len += (size_t)sprintf(out + len, "%lld\n", k + ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
