#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    const long long LIMIT = 1000000LL; /* 10^6 cubed is 10^18, the largest |x| */
    for (int k = 0; k < q; k++) {
        long long x;
        scanf("%lld", &x);
        long long s = x < 0 ? -x : x;
        /* Search r with r^3 == s in [0, min(s, 10^6)]; the bound keeps mid^3 at most 10^18. */
        long long lo = 0, hi = s < LIMIT ? s : LIMIT, root = -1;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            long long cube = mid * mid * mid;
            if (cube == s) { root = mid; break; }
            if (cube < s) lo = mid + 1;
            else hi = mid - 1;
        }
        if (root >= 0) printf("%lld\n", x < 0 ? -root : root);
        else printf("NO\n");
    }
    return 0;
}
