#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    const long long LIMIT = 1000000LL; /* 10^6 cubed is 10^18, the largest |x| */
    for (int k = 0; k < q; k++) {
        long long x;
        scanf("%lld", &x);
        long long s = x < 0 ? -x : x;
        /* The first r with r^3 >= s; hi = min(s, 10^6) keeps mid^3 at most 10^18. */
        long long lo = 0, hi = s < LIMIT ? s : LIMIT;
        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;
            if (mid * mid * mid >= s) hi = mid;
            else lo = mid + 1;
        }
        if (lo * lo * lo == s) printf("%lld\n", x < 0 ? -lo : lo);
        else printf("NO\n");
    }
    return 0;
}
