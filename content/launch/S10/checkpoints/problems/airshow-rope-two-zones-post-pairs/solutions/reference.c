#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* x[i], y[i] are the posts, counter-clockwise. Returns the number of good ordered pairs. */
long long count_ropes(int n, const int* x, const int* y, long long p, long long q) {
    long long* rx = (long long*)malloc(2 * n * sizeof(long long));
    long long* ry = (long long*)malloc(2 * n * sizeof(long long));
    long long* pre = (long long*)calloc(2 * n, sizeof(long long));
    for (int t = 0; t < 2 * n; t++) {
        rx[t] = x[t % n] - x[0];
        ry[t] = y[t % n] - y[0];
        if (t > 0) pre[t] = pre[t - 1] + rx[t - 1] * ry[t] - ry[t - 1] * rx[t];
    }
    long long most = pre[n] - q, good = 0;
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) {
        if (lo < i + 1) lo = i + 1;
        if (hi < i + 1) hi = i + 1;
        while (lo < i + n && pre[lo] - pre[i] + rx[lo] * ry[i] - ry[lo] * rx[i] < p) lo++;
        while (hi < i + n && pre[hi] - pre[i] + rx[hi] * ry[i] - ry[hi] * rx[i] <= most) hi++;
        if (hi > lo) good += hi - lo;
    }
    free(rx);
    free(ry);
    free(pre);
    return good;
}

int main(void) {
    int n;
    long long p, q;
    if (scanf("%d %lld %lld", &n, &p, &q) != 3) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", count_ropes(n, x, y, p, q));
    free(x);
    free(y);
    return 0;
}
