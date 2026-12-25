#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Stone i is at (x[i], y[i]). Returns the number of fair bunds. The arrays may be reordered. */
long long count_bunds(long long m, int n, long long* x, long long* y) {
    long long* pre = (long long*)calloc(n, sizeof(long long));
    for (int turn = 0; turn < 2; turn++) {
        for (int k = 1; k < n; k++) {
            pre[k] = pre[k - 1] + (x[k - 1] - x[0]) * (y[k] - y[0]) - (y[k - 1] - y[0]) * (x[k] - x[0]);
        }
        if (pre[n - 1] >= 0) break;
        for (int a = 0, b = n - 1; a < b; a++, b--) {
            long long t = x[a];
            x[a] = x[b];
            x[b] = t;
            t = y[a];
            y[a] = y[b];
            y[b] = t;
        }
    }
    long long whole = pre[n - 1], good = 0;
    int low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        long long ax = x[i] - x[0], ay = y[i] - y[0];
        if (low < i + 1) low = i + 1;
        while (low < n && pre[low] - pre[i] + (x[low] - x[0]) * ay - (y[low] - y[0]) * ax < m) low++;
        if (high < i + 1) high = i + 1;
        while (high < n && pre[high] - pre[i] + (x[high] - x[0]) * ay - (y[high] - y[0]) * ax <= whole - m) high++;
        if (high > low) good += high - low;
    }
    free(pre);
    return good;
}

int main(void) {
    int n;
    long long m;
    if (scanf("%d %lld", &n, &m) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%lld\n", count_bunds(m, n, x, y));
    free(x);
    free(y);
    return 0;
}
