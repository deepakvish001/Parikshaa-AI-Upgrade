#include <stdio.h>

static long long gcd_ll(long long a, long long b) {
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

int main(void) {
    const long long LIMIT = 1000000000000000000LL; /* 10^18 */
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long cur = 1; /* the lcm of the periods read so far, always <= 10^18 */
    int big = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        if (big) continue; /* keep reading, the answer is already BIG */
        long long g = gcd_ll(cur, x);
        long long step = x / g;
        /* lcm(cur, x) = cur * step; divide first so nothing passes 2^63 */
        if (cur > LIMIT / step) big = 1;
        else cur = cur * step;
    }
    if (big) printf("BIG\n");
    else printf("%lld\n", cur);
    return 0;
}
