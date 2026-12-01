#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* piv = the turn: the first i with a[i] <= a[n - 1]; a[piv] is the lightest chain */
    int lo = 0, hi = n - 1, ans = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    int piv = ans;
    char *out = malloc((size_t)q * 48 + 1);
    size_t len = 0;
    while (q--) {
        long long x;
        scanf("%lld", &x);
        /* floor: the last i with a[i] <= x, in the heavy run a[0..piv-1] or the light run a[piv..n-1] */
        if (piv > 0 && a[0] <= x) { lo = 0; hi = piv - 1; }
        else { lo = piv; hi = n - 1; }
        int f = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= x) { f = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        /* ceil: the first i with a[i] >= x */
        if (x <= a[n - 1]) { lo = piv; hi = n - 1; }
        else { lo = 0; hi = piv - 1; }
        int c = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) { c = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        len += (size_t)sprintf(out + len, "%lld %lld\n", f >= 0 ? a[f] : -1LL, c >= 0 ? a[c] : -1LL);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
