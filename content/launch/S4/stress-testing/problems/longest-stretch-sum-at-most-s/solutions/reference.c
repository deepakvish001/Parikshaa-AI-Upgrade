#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long S;
    if (scanf("%d %lld", &n, &S) != 2) return 0;
    /* pre = running net units; best[i] = max(pre[0..i]), which never goes down */
    long long *best = malloc(sizeof(long long) * (size_t)(n + 1));
    long long pre = 0;
    best[0] = 0;
    int ans = 0;
    for (int r = 1; r <= n; r++) {
        long long x;
        scanf("%lld", &x);
        pre += x;
        long long need = pre - S;
        int lo = 0, hi = r - 1, l = r;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (best[mid] >= need) {
                l = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        if (r - l > ans) ans = r - l;
        best[r] = best[r - 1] > pre ? best[r - 1] : pre;
    }
    printf("%d\n", ans);
    free(best);
    return 0;
}
