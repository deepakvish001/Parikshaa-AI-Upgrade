#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* the turn t: just after the only drop, or 0 when there is none */
    int t = 0;
    for (int i = 1; i < n; i++) {
        if (a[i - 1] > a[i]) {
            t = i;
            break;
        }
    }
    char *out = malloc((size_t)q * 4 + 1);
    size_t len = 0;
    while (q--) {
        long long x;
        scanf("%lld", &x);
        int lo, hi;
        if (t > 0 && x >= a[0]) {
            lo = 0;
            hi = t - 1;
        } else {
            lo = t;
            hi = n - 1;
        }
        int found = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == x) {
                found = 1;
                break;
            }
            if (a[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        len += (size_t)sprintf(out + len, "%s\n", found ? "YES" : "NO");
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
