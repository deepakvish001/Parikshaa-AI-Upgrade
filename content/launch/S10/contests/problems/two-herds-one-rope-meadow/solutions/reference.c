#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long *xs, *ys, *area, *edge_sum, inside;

static long long common(long long a, long long b) {
    a = llabs(a);
    b = llabs(b);
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static long long diff(int i, int j) {
    long long rope = common(xs[j] - xs[i], ys[j] - ys[i]);
    long long twice = area[j] - area[i] + xs[j] * ys[i] - ys[j] * xs[i];
    long long one = (twice - (edge_sum[j] - edge_sum[i] + rope) + 2) / 2;
    return 2 * one - inside + rope - 1;
}
/* Posts (x[k], y[k]) counter-clockwise. Return the number of fair ropes. */
long long fair_ropes(int n, const long long* x, const long long* y, long long d) {
    xs = (long long*)calloc(2 * n, sizeof(long long));
    ys = (long long*)calloc(2 * n, sizeof(long long));
    area = (long long*)calloc(2 * n, sizeof(long long));
    edge_sum = (long long*)calloc(2 * n, sizeof(long long));
    for (int k = 0; k < 2 * n; k++) {
        xs[k] = x[k % n] - x[0];
        ys[k] = y[k % n] - y[0];
    }
    for (int k = 0; k + 1 < 2 * n; k++) {
        area[k + 1] = area[k] + xs[k] * ys[k + 1] - ys[k] * xs[k + 1];
        edge_sum[k + 1] = edge_sum[k] + common(xs[k + 1] - xs[k], ys[k + 1] - ys[k]);
    }
    inside = (area[n] - edge_sum[n] + 2) / 2;
    long long total = 0;
    int lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        int last = i + n - 2;
        lo = lo > i + 2 ? lo : i + 2;
        while (lo <= last && diff(i, lo) < -d) lo++;
        hi = hi > lo ? hi : lo;
        while (hi <= last && diff(i, hi) <= d) hi++;
        total += hi - lo;
    }
    return total / 2;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%lld\n", fair_ropes(n, x, y, d));
    return 0;
}
