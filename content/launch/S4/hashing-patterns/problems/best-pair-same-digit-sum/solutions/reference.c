#include <stdio.h>

/* A digit sum is at most 1 + 9 * 9 = 82 (for 1999999999), so a plain array of 83 slots replaces
   the map: best[s] = the largest value seen so far with digit sum s, or 0 for none yet. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long best[83] = {0};
    long long ans = -1;   /* a pair can reach 4 * 10^9: needs 64 bits */
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        int s = 0;
        for (long long y = x; y > 0; y /= 10) s += (int)(y % 10);
        if (best[s] > 0 && best[s] + x > ans) ans = best[s] + x;
        if (x > best[s]) best[s] = x;
    }
    printf("%lld\n", ans);
    return 0;
}
