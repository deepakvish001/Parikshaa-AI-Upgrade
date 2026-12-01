#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* p[i] = fare from stop 1 to stop i (64-bit), so the fare from l to r is p[r] - p[l] */
    long long *p = malloc(sizeof(long long) * (size_t)(n + 1));
    p[0] = 0;
    p[1] = 0;
    for (int i = 2; i <= n; i++) {
        long long fi;
        scanf("%lld", &fi);
        p[i] = p[i - 1] + fi;
    }
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        int l;
        long long b;
        scanf("%d %lld", &l, &b);
        long long lim = p[l] + b;
        /* last true on r in l..n: p[r] <= lim */
        int lo = l, hi = n, ans = l;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        len += (size_t)sprintf(out + len, "%d\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(p);
    return 0;
}
