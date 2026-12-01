#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    /* the top p: first i in 0..n-2 with h[i] > h[i + 1], else n - 1 */
    int lo = 0, hi = n - 2, p = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (h[mid] > h[mid + 1]) {
            p = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    char *out = malloc((size_t)q * 16 + 1);
    size_t len = 0;
    while (q--) {
        long long x;
        scanf("%lld", &x);
        int first = -1, second = -1;
        lo = 0;
        hi = p;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid] == x) {
                first = mid + 1;
                break;
            }
            if (h[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        lo = p + 1;
        hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid] == x) {
                second = mid + 1;
                break;
            }
            if (h[mid] > x) lo = mid + 1;
            else hi = mid - 1;
        }
        if (first == -1 && second == -1) len += (size_t)sprintf(out + len, "-1\n");
        else if (first == -1) len += (size_t)sprintf(out + len, "%d\n", second);
        else if (second == -1) len += (size_t)sprintf(out + len, "%d\n", first);
        else len += (size_t)sprintf(out + len, "%d %d\n", first, second);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(h);
    return 0;
}
