#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* low[i], high[i] is the range of day i (0-based). Return the smallest arrivals, or -1. */
long long fewest_arrivals(int n, long long x, long long y, const long long* low, const long long* high) {
    long long* lo = (long long*)malloc(n * sizeof(long long));
    long long* hi = (long long*)malloc(n * sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        lo[i] = low[i];
        hi[i] = high[i];
        if (i < n - 1) {
            if (lo[i + 1] - x > lo[i]) lo[i] = lo[i + 1] - x;
            if (hi[i + 1] + y < hi[i]) hi[i] = hi[i + 1] + y;
        }
    }
    long long count = hi[0], total = 0;
    for (int i = 0; i < n; i++)
        if (lo[i] > hi[i]) total = -1;
    for (int i = 1; i < n && total >= 0; i++) {
        long long after = count;
        if (after < lo[i]) after = lo[i];
        if (after > hi[i]) after = hi[i];
        if (after > count) total += after - count;
        count = after;
    }
    free(lo);
    free(hi);
    return total;
}

int main(void) {
    int n;
    long long x, y;
    if (scanf("%d %lld %lld", &n, &x, &y) != 3) return 0;
    long long* low = (long long*)malloc(n * sizeof(long long));
    long long* high = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &low[i], &high[i]);
    printf("%lld\n", fewest_arrivals(n, x, y, low, high));
    free(low);
    free(high);
    return 0;
}
