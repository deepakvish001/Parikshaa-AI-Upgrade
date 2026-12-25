#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_cuts(int n, const long long* x, const long long* y, long long d) {
    long long* px = (long long*)malloc(2 * n * sizeof(long long));
    long long* py = (long long*)malloc(2 * n * sizeof(long long));
    long long* pre = (long long*)calloc(2 * n, sizeof(long long));
    for (int k = 0; k < 2 * n; k++) px[k] = x[k % n] - x[0], py[k] = y[k % n] - y[0];
    for (int k = 0; k + 1 < 2 * n; k++) pre[k + 1] = pre[k] + px[k] * py[k + 1] - py[k] * px[k + 1];
    long long total = pre[n], low = total - 2 * d, high = total + 2 * d, count = 0;
    int start = 0, end = 0;
    for (int i = 0; i < n; i++) {
        int last = i + n - 1;
        long long base = pre[i], xi = px[i], yi = py[i];
        if (start < i + 2) start = i + 2;
        while (start < last && 2 * (pre[start] - base + px[start] * yi - py[start] * xi) < low) start++;
        if (end < start) end = start;
        while (end < last && 2 * (pre[end] - base + px[end] * yi - py[end] * xi) <= high) end++;
        count += end - start;
    }
    free(px);
    free(py);
    free(pre);
    return count / 2;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%lld\n", count_cuts(n, x, y, d));
    free(x);
    free(y);
    return 0;
}
