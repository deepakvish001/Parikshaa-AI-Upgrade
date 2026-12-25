#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long root_up(long long s) {
    long long t = (long long)sqrtl((long double)s);
    while (t * t > s) t--;
    while (t * t < s) t++;
    return t;
}

static int by_value(const void* a, const void* b) {
    long long u = *(const long long*)a, v = *(const long long*)b;
    return (u > v) - (u < v);
}

static int up_to(const long long* a, int n, long long limit) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (a[mid] <= limit) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* Write inside[j] and partly[j] for every radius[j]. */
void lamp_rings(int n, int q, long long cx, long long cy, const long long* x, const long long* y, const long long* r,
                const long long* radius, int* inside, int* partly) {
    long long* full = (long long*)malloc(sizeof(long long) * n);
    long long* near = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) {
        long long dx = x[i] - cx, dy = y[i] - cy;
        long long up = root_up(dx * dx + dy * dy);
        full[i] = up + r[i];
        near[i] = up - r[i];
    }
    qsort(full, n, sizeof(long long), by_value);
    qsort(near, n, sizeof(long long), by_value);
    for (int j = 0; j < q; j++) {
        inside[j] = up_to(full, n, radius[j]);
        partly[j] = up_to(near, n, radius[j]) - inside[j];
    }
    free(full);
    free(near);
}

int main(void) {
    int n, q;
    long long cx, cy;
    if (scanf("%d %d %lld %lld", &n, &q, &cx, &cy) != 4) return 0;
    long long* x = (long long*)malloc(sizeof(long long) * n);
    long long* y = (long long*)malloc(sizeof(long long) * n);
    long long* r = (long long*)malloc(sizeof(long long) * n);
    long long* radius = (long long*)malloc(sizeof(long long) * q);
    int* inside = (int*)malloc(sizeof(int) * q);
    int* partly = (int*)malloc(sizeof(int) * q);
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &x[i], &y[i], &r[i]);
    for (int j = 0; j < q; j++) scanf("%lld", &radius[j]);
    lamp_rings(n, q, cx, cy, x, y, r, radius, inside, partly);
    for (int j = 0; j < q; j++) printf("%d %d\n", inside[j], partly[j]);
    return 0;
}
