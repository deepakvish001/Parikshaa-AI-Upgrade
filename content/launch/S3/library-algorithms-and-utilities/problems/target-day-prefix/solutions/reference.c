#include <stdio.h>
#include <stdlib.h>

/* Running totals in long long, then a hand-written lower_bound for every target. */
int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *pre = malloc(sizeof(long long) * (size_t)n);
    long long run = 0;
    for (int i = 0; i < n; i++) {
        long long v;
        if (scanf("%lld", &v) != 1) return 0;
        run += v;
        pre[i] = run;
    }
    char *out = malloc((size_t)q * 8 + 16);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        long long t;
        if (scanf("%lld", &t) != 1) return 0;
        int lo = 0, hi = n; /* first index with pre[i] >= t */
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (pre[mid] < t) lo = mid + 1;
            else hi = mid;
        }
        if (lo < n) len += sprintf(out + len, "%d\n", lo + 1);
        else len += sprintf(out + len, "NEVER\n");
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(pre);
    return 0;
}
