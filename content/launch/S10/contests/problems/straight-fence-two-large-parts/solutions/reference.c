#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Posts are (x[i], y[i]), counter-clockwise. Returns the number of allowed fences. */
long long count_fences(int n, long long k, const int* x, const int* y) {
    long long* px = (long long*)malloc(2 * n * sizeof(long long));
    long long* py = (long long*)malloc(2 * n * sizeof(long long));
    long long* area = (long long*)calloc(2 * n + 1, sizeof(long long));
    for (int t = 0; t < 2 * n; t++) {
        px[t] = x[t % n] - x[0];
        py[t] = y[t % n] - y[0];
    }
    for (int t = 0; t < 2 * n; t++) {
        int u = (t + 1) % n;
        area[t + 1] = area[t] + px[t] * py[u] - px[u] * py[t];
    }
    long long total = area[n], found = 0;
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) {
        if (lo <= i) lo = i + 1;
        while (lo < i + n && area[lo] - area[i] + px[lo] * py[i] - px[i] * py[lo] < k) lo++;
        if (hi < lo) hi = lo;
        while (hi < i + n && area[hi] - area[i] + px[hi] * py[i] - px[i] * py[hi] <= total - k) hi++;
        found += hi - lo;
    }
    free(px);
    free(py);
    free(area);
    return found / 2;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", count_fences(n, k, x, y));
    free(x);
    free(y);
    return 0;
}
