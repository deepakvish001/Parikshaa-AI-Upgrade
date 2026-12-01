#include <stdio.h>

static char s[200005], t[200005], ans[200005];

int main(void) {
    int n, q;
    if (scanf("%d %d %200000s %200000s", &n, &q, s, t) != 4) return 0;
    for (int j = 0; j < q; j++) {
        char c = t[j];
        /* First index with s[i] > c; -1 means none, then wrap round to s[0]. */
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (s[mid] > c) {
                idx = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        ans[j] = idx != -1 ? s[idx] : s[0];
    }
    ans[q] = '\0';
    printf("%s\n", ans);
    return 0;
}
