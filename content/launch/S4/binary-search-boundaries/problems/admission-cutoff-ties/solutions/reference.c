#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* a[0..n-1], non-increasing */
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    char *out = malloc((size_t)q * 24 + 1);
    size_t len = 0;
    while (q--) {
        int k;
        scanf("%d", &k);
        int cut = a[k - 1];
        /* first true of "a[i] <= cut" */
        int lo = 0, hi = n - 1, first = k - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= cut) {
                first = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        /* last true of "a[i] >= cut" */
        lo = 0;
        hi = n - 1;
        int last = k - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= cut) {
                last = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        len += (size_t)sprintf(out + len, "%d %d\n", cut, last - first + 1);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
