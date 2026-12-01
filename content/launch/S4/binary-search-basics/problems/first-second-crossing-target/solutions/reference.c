#include <stdio.h>

/* Does a * t * t + b * t reach T? a * t * t is never computed when it could overflow. */
static int reaches(long long a, long long b, long long t, long long T) {
    long long bt = b * t; /* at most 10^18 */
    if (bt >= T) return 1;
    long long need = T - bt;
    return t * t >= (need + a - 1) / a; /* a * t * t >= need, without the product */
}

int main(void) {
    long long a, b;
    int q;
    if (scanf("%lld %lld %d", &a, &b, &q) != 3) return 0;
    const long long LIMIT = 1000000000LL;
    for (int k = 0; k < q; k++) {
        long long T;
        scanf("%lld", &T);
        long long lo = 0, hi = T < LIMIT ? T : LIMIT, ans = hi;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            if (reaches(a, b, mid, T)) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        printf("%lld\n", ans);
    }
    return 0;
}
