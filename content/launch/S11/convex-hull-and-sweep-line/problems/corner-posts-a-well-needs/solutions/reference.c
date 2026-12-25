#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long turn_of(const long long* xs, const long long* ys, int i, int j, long long px, long long py) {
    return (xs[j] - xs[i]) * (py - ys[i]) - (ys[j] - ys[i]) * (px - xs[i]);
}

void critical_corners(int n, const long long* xs, const long long* ys, int q, const long long* wx, const long long* wy, int* result) {
    for (int w = 0; w < q; w++) {
        long long px = wx[w], py = wy[w];
        if (turn_of(xs, ys, 0, 1, px, py) < 0 || turn_of(xs, ys, 0, n - 1, px, py) > 0) {
            result[w] = -1;
            continue;
        }
        int lo = 1, hi = n - 1;
        while (hi - lo > 1) {
            int mid = (lo + hi) / 2;
            if (turn_of(xs, ys, 0, mid, px, py) >= 0) lo = mid;
            else hi = mid;
        }
        if (turn_of(xs, ys, lo, lo + 1, px, py) < 0) {
            result[w] = -1;
            continue;
        }
        int near[5] = {lo, (lo + 1) % n, n - 1, 0, 1};
        int needed = 0;
        for (int a = 0; a < 5; a++) {
            int seen = 0;
            for (int b = 0; b < a; b++)
                if (near[b] == near[a]) seen = 1;
            int i = near[a];
            if (!seen && turn_of(xs, ys, (i + n - 1) % n, (i + 1) % n, px, py) < 0) needed++;
        }
        result[w] = needed;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* xs = malloc(n * sizeof(long long));
    long long* ys = malloc(n * sizeof(long long));
    long long* wx = malloc(q * sizeof(long long));
    long long* wy = malloc(q * sizeof(long long));
    int* result = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    for (int i = 0; i < q; i++) scanf("%lld %lld", &wx[i], &wy[i]);
    critical_corners(n, xs, ys, q, wx, wy, result);
    for (int i = 0; i < q; i++) printf("%d\n", result[i]);
    return 0;
}
