#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* at most 10^5 printed positions of up to 10 digits, plus 1 newline per visitor */
    char *out = malloc((size_t)100000 * 11 + (size_t)q + 16);
    size_t len = 0;
    while (q--) {
        long long x;
        int k;
        scanf("%lld %d", &x, &k);
        /* first true: the first L in [0, n - k] with x - a[L] <= a[L + k] - x; L = n - k by default */
        int lo = 0, hi = n - k - 1, L = n - k;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (x - a[mid] <= a[mid + k] - x) { L = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        for (int i = L; i < L + k; i++) len += (size_t)sprintf(out + len, i > L ? " %lld" : "%lld", a[i]);
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
