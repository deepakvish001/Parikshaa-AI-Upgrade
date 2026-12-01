#include <stdio.h>

/* How many cells are <= x: line i of the short side has min(c, x / i) of them. Stops at k. */
static long long cells_upto(long long x, long long r, long long c, long long k) {
    long long total = 0;
    for (long long i = 1; i <= r; i++) {
        long long t = x / i;
        if (t == 0) break;
        total += (t < c ? t : c);
        if (total >= k) break;
    }
    return total;
}

int main(void) {
    long long n, m, k;
    if (scanf("%lld %lld %lld", &n, &m, &k) != 3) return 0;
    long long r = n < m ? n : m, c = n < m ? m : n;
    /* First true: the smallest x with at least k cells <= x. */
    long long lo = 1, hi = n * m, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (cells_upto(mid, r, c, k) >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    return 0;
}
