#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int litWall(int n, const int* xs, const int* ys, int e, long long x, long long y) {
    int f = e + 1 < n ? e + 1 : 0;
    return (long long)(xs[f] - xs[e]) * (y - ys[e]) - (long long)(ys[f] - ys[e]) * (x - xs[e]) < 0;
}
static int halfOf(long long bx, long long by, long long x, long long y) {
    long long s = bx * y - by * x;
    return (s > 0 || (s == 0 && bx * x + by * y > 0)) ? 0 : 1;
}
static int sliceOf(int n, const int* xs, const int* ys, long long ox, long long oy, long long dx, long long dy) {
    long long bx = 3LL * xs[0] - ox, by = 3LL * ys[0] - oy;
    int h = halfOf(bx, by, dx, dy), low = 0, high = n - 1;
    while (low < high) {
        int m = (low + high + 1) / 2;
        long long x = 3LL * xs[m] - ox, y = 3LL * ys[m] - oy;
        int g = halfOf(bx, by, x, y);
        if (g < h || (g == h && x * dy - y * dx >= 0)) low = m;
        else high = m - 1;
    }
    return low;
}
static void stretchOf(int n, const int* xs, const int* ys, long long ox, long long oy, long long x, long long y, int* start, int* length) {
    long long dx = 3 * x - ox, dy = 3 * y - oy;
    *start = 0;
    *length = 0;
    if (dx == 0 && dy == 0) return;
    int inside = sliceOf(n, xs, ys, ox, oy, dx, dy);
    if (!litWall(n, xs, ys, inside, x, y)) return;
    int dark = sliceOf(n, xs, ys, ox, oy, -dx, -dy);
    int low = 0, high = (inside - dark + n) % n;
    while (high - low > 1) {
        int m = (low + high) / 2;
        if (litWall(n, xs, ys, (dark + m) % n, x, y)) high = m;
        else low = m;
    }
    *start = (dark + high) % n;
    low = 0;
    high = (dark - inside + n) % n;
    while (high - low > 1) {
        int m = (low + high) / 2;
        if (litWall(n, xs, ys, (inside + m) % n, x, y)) low = m;
        else high = m;
    }
    *length = (inside + high - *start + n) % n;
}
/* corners counter-clockwise, lamps at (a, b) and (c, d). Writes the two counts. */
void lit_sides(int n, const int* xs, const int* ys, int a, int b, int c, int d, int* one, int* both) {
    int i = n / 3, j = 2 * n / 3;
    long long ox = (long long)xs[0] + xs[i] + xs[j], oy = (long long)ys[0] + ys[i] + ys[j];
    int s1, l1, s2, l2;
    stretchOf(n, xs, ys, ox, oy, a, b, &s1, &l1);
    stretchOf(n, xs, ys, ox, oy, c, d, &s2, &l2);
    int gap = (s2 - s1 + n) % n;
    int first = (l1 < gap + l2 ? l1 : gap + l2) - gap;
    int second = l1 < gap + l2 - n ? l1 : gap + l2 - n;
    *both = (first > 0 ? first : 0) + (second > 0 ? second : 0);
    *one = l1 + l2 - *both;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* xs = (int*)malloc(n * sizeof(int));
    int* ys = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &xs[i], &ys[i]);
    while (q--) {
        int a, b, c, d, one, both;
        scanf("%d %d %d %d", &a, &b, &c, &d);
        lit_sides(n, xs, ys, a, b, c, d, &one, &both);
        printf("%d %d\n", one, both);
    }
    free(xs); free(ys);
    return 0;
}
