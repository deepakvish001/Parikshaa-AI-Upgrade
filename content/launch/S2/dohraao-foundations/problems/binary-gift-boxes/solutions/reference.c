#include <stdio.h>

/* The boxes of this level have the sizes lo..hi, and hi is lo or lo + 1.
   A size is new exactly when it is smaller than the last size counted. */
static long long count_sizes(long long lo, long long hi, long long last) {
    long long fresh = 0;
    if (hi < last) {
        fresh++;
        last = hi;
    }
    if (lo < last) {
        fresh++;
        last = lo;
    }
    if (hi == 1) return fresh;
    long long small = (lo > 1) ? lo : hi;
    return fresh + count_sizes(small / 2, (hi + 1) / 2, last);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", count_sizes(n, n, n + 1));
    }
    return 0;
}
