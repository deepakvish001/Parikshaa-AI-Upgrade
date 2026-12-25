#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int side_of(int k, const long long* x, const long long* y, long long px, long long py) {
    int lo = 0, hi = k - 2;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (x[mid] <= px) lo = mid;
        else hi = mid - 1;
    }
    long long cross = (x[lo + 1] - x[lo]) * (py - y[lo]) - (y[lo + 1] - y[lo]) * (px - x[lo]);
    return (cross > 0) - (cross < 0);
}

/* River points (x[i], y[i]) from west to east; order i is o[4i..4i+3] = px py dx dy. */
int drone_orders(int k, const long long* x, const long long* y, int n, const long long* o) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        int first = side_of(k, x, y, o[4 * i], o[4 * i + 1]);
        int second = side_of(k, x, y, o[4 * i + 2], o[4 * i + 3]);
        if (first * second < 0) total++;
    }
    return total;
}

int main(void) {
    int k, n;
    if (scanf("%d", &k) != 1) return 0;
    long long* x = (long long*)malloc(k * sizeof(long long));
    long long* y = (long long*)malloc(k * sizeof(long long));
    for (int i = 0; i < k; i++) scanf("%lld %lld", &x[i], &y[i]);
    if (scanf("%d", &n) != 1) return 0;
    long long* o = (long long*)malloc(4 * (size_t)n * sizeof(long long));
    for (int i = 0; i < 4 * n; i++) scanf("%lld", &o[i]);
    printf("%d\n", drone_orders(k, x, y, n, o));
    free(x);
    free(y);
    free(o);
    return 0;
}
