#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pairs (p, q) with p, q >= 0 and p + q <= m */
static long long triangle(long long m) {
    if (m < 0) return 0;
    long long a = m + 1, b = m + 2;
    return a % 2 == 0 ? (a / 2) * b : a * (b / 2);
}

static long long upto(long long s, long long lx, long long ly, long long w, long long h) {
    long long m = s - lx - ly;
    return triangle(m) - triangle(m - w) - triangle(m - h) + triangle(m - w - h);
}

long long cells_for_all(int n, const long long* x, const long long* y, const long long* r) {
    long long big = 10000000000LL;
    long long lx = -big, ly = -big, ls = -big, hx = big, hy = big, hs = big;
    for (int i = 0; i < n; i++) {
        if (x[i] - r[i] > lx) lx = x[i] - r[i];
        if (x[i] + r[i] < hx) hx = x[i] + r[i];
        if (y[i] - r[i] > ly) ly = y[i] - r[i];
        if (y[i] + r[i] < hy) hy = y[i] + r[i];
        if (x[i] + y[i] - r[i] > ls) ls = x[i] + y[i] - r[i];
        if (x[i] + y[i] + r[i] < hs) hs = x[i] + y[i] + r[i];
    }
    if (lx > hx || ly > hy || ls > hs) return 0;
    long long w = hx - lx + 1, h = hy - ly + 1;
    return upto(hs, lx, ly, w, h) - upto(ls - 1, lx, ly, w, h);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    long long* r = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &x[i], &y[i], &r[i]);
    printf("%lld\n", cells_for_all(n, x, y, r));
    free(x);
    free(y);
    free(r);
    return 0;
}
