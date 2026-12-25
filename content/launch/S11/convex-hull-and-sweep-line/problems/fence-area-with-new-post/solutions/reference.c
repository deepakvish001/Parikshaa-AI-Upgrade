#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int wedge(const long long* vx, const long long* vy, int n, long long x, long long y) {
    int lo = 1, hi = n - 1;
    while (hi - lo > 1) {
        int mid = (lo + hi) / 2;
        if (vx[mid] * y - vy[mid] * x >= 0) lo = mid;
        else hi = mid;
    }
    return lo;
}

static int seen(const long long* vx, const long long* vy, int n, long long x, long long y, int j) {
    j = (j % n + n) % n;
    int k = (j + 1) % n;
    return (vx[k] - vx[j]) * (y - vy[j]) - (vy[k] - vy[j]) * (x - vx[j]) < 0;
}

void grown_areas(int n, const long long* xs, const long long* ys, int q, const long long* px, const long long* py, long long* result) {
    long long* vx = malloc(n * sizeof(long long));
    long long* vy = malloc(n * sizeof(long long));
    long long* pref = malloc((n + 1) * sizeof(long long));
    for (int j = 0; j < n; j++) {
        vx[j] = xs[j] - xs[0];
        vy[j] = ys[j] - ys[0];
    }
    pref[0] = 0;
    for (int j = 0; j < n; j++) {
        int k = (j + 1) % n;
        pref[j + 1] = pref[j] + vx[j] * vy[k] - vy[j] * vx[k];
    }
    long long total = pref[n];
    for (int w = 0; w < q; w++) {
        long long x = px[w] - xs[0], y = py[w] - ys[0];
        int first = vx[1] * y - vy[1] * x < 0;
        int last = vx[n - 1] * y - vy[n - 1] * x > 0;
        int a, b;
        if (first && last) {
            a = 0;
            b = wedge(vx, vy, n, -x, -y);
        } else if (first) {
            a = 0;
            b = n - 1;
        } else if (last) {
            a = n - 1;
            b = 0;
        } else {
            a = wedge(vx, vy, n, x, y);
            b = 0;
            if (!seen(vx, vy, n, x, y, a)) {
                result[w] = total;
                continue;
            }
        }
        int lo = 1, hi = (b - a + n) % n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (seen(vx, vy, n, x, y, a + mid)) lo = mid + 1;
            else hi = mid;
        }
        int end = (a + lo) % n;
        lo = 1;
        hi = (a - b + n) % n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (seen(vx, vy, n, x, y, a - mid)) lo = mid + 1;
            else hi = mid;
        }
        int start = (a - lo + 1 + n) % n;
        long long chain = pref[end] - pref[start] + (end < start ? total : 0);
        long long cross = x * (vy[start] - vy[end]) - y * (vx[start] - vx[end]);
        result[w] = total - chain - cross;
    }
    free(vx);
    free(vy);
    free(pref);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* xs = malloc(n * sizeof(long long));
    long long* ys = malloc(n * sizeof(long long));
    long long* px = malloc(q * sizeof(long long));
    long long* py = malloc(q * sizeof(long long));
    long long* result = malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    for (int i = 0; i < q; i++) scanf("%lld %lld", &px[i], &py[i]);
    grown_areas(n, xs, ys, q, px, py, result);
    for (int i = 0; i < q; i++) printf("%lld\n", result[i]);
    return 0;
}
