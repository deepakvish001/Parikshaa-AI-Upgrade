#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* hi/lo = best/worst block ending at the current shop; bestHi/bestLo = best/worst straight block */
    long long x;
    scanf("%lld", &x);
    long long total = x, hi = x, lo = x, bestHi = x, bestLo = x;
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        hi = (hi + x > x) ? hi + x : x;
        lo = (lo + x < x) ? lo + x : x;
        if (hi > bestHi) bestHi = hi;
        if (lo < bestLo) bestLo = lo;
        total += x;
    }
    long long ans;
    if (bestHi < 0) {
        ans = bestHi;
    } else {
        ans = bestHi;
        if (total - bestLo > ans) ans = total - bestLo;
    }
    printf("%lld\n", ans);
    return 0;
}
