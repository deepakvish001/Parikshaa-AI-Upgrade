#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *s = malloc(sizeof(int) * (size_t)n), *d = malloc(sizeof(int) * (size_t)n);   /* booking i holds minutes s[i] .. s[i] + d[i] - 1 */
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &d[i]);
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        int t;
        scanf("%d", &t);
        /* last true of "s[i] <= t" */
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (s[mid] <= t) {
                idx = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        int ans = (idx >= 0 && t < s[idx] + d[idx]) ? idx + 1 : 0;
        len += (size_t)sprintf(out + len, "%d\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(s);
    free(d);
    return 0;
}
