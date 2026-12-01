#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* piv = index of the smallest number: the first i with a[i] <= a[n - 1] */
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= a[n - 1]) hi = mid;
        else lo = mid + 1;
    }
    int piv = lo;
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    while (q--) {
        long long x;
        scanf("%lld", &x);
        /* sorted place s is sheet index (s + piv) % n; first place with value >= x */
        lo = 0;
        hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[(mid + piv) % n] >= x) hi = mid;
            else lo = mid + 1;
        }
        int ans = -1;
        if (lo < n && a[(lo + piv) % n] == x) ans = (lo + piv) % n + 1;
        len += (size_t)sprintf(out + len, "%d\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
