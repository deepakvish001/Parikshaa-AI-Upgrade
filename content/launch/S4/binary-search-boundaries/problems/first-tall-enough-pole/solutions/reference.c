#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* pm[i] = the tallest of poles 1..i+1; it never goes down */
    int *pm = malloc(sizeof(int) * (size_t)n);
    int best = 0;
    for (int i = 0; i < n; i++) {
        int v;
        scanf("%d", &v);
        if (v > best) best = v;
        pm[i] = best;
    }
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    while (q--) {
        int h;
        scanf("%d", &h);
        /* first true: the first index whose prefix maximum is >= h; ans stays -1 if there is none */
        int lo = 0, hi = n - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (pm[mid] >= h) {
                ans = mid + 1;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        len += (size_t)sprintf(out + len, "%d\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(pm);
    return 0;
}
