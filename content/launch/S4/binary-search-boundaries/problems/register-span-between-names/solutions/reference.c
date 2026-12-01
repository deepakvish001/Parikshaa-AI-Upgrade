#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every name has at most 10 letters, so each fits in 11 chars with its '\0'. */
static char a[200000][11];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%10s", a[i]);
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    char x[11], y[11];
    while (q--) {
        scanf("%10s %10s", x, y);
        /* first true: the first line whose name is >= x (n if there is none) */
        int lo = 0, hi = n - 1, f = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (strcmp(a[mid], x) >= 0) {
                f = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        /* last true: the last line whose name is <= y (-1 if there is none) */
        lo = 0;
        hi = n - 1;
        int l = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (strcmp(a[mid], y) <= 0) {
                l = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        int hasX = f < n && strcmp(a[f], x) == 0;
        int hasY = l >= 0 && strcmp(a[l], y) == 0;
        int ans = (hasX && hasY) ? l - f + 1 : 0;
        len += (size_t)sprintf(out + len, "%d\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
