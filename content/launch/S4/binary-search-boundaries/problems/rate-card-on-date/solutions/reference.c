#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* change i starts on day d[i] with the rate r[i]; days are strictly increasing */
    int *d = malloc(sizeof(int) * (size_t)n);
    int *r = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d %d", &d[i], &r[i]);
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        int t;
        scanf("%d", &t);
        /* last true: the last change whose day is <= t (idx = -1 if t is before every change) */
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (d[mid] <= t) {
                idx = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        len += (size_t)sprintf(out + len, "%d\n", idx >= 0 ? r[idx] : -1);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(d);
    free(r);
    return 0;
}
