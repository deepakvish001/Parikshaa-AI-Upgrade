#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int half_of(long long dx, long long dy) {
    return dy > 0 || (dy == 0 && dx > 0) ? 0 : 1;
}

static int first_from(int n, const long long* x, const long long* y, long long dx, long long dy) {
    int h = half_of(dx, dy), low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        long long ex = x[(mid + 1) % n] - x[mid], ey = y[(mid + 1) % n] - y[mid];
        int eh = half_of(ex, ey);
        if (eh < h || (eh == h && ex * dy - ey * dx > 0)) low = mid + 1;
        else high = mid;
    }
    return low % n;
}

static int first_at(int n, const long long* x, const long long* y, long long dx, long long dy, long long base, int from, int low, int high, int sign, int or_zero) {
    while (low < high) {
        int mid = (low + high) / 2, i = (from + mid) % n;
        long long value = sign * (dx * y[i] - dy * x[i] - base);
        if (value > 0 || (or_zero && value == 0)) high = mid;
        else low = mid + 1;
    }
    return low;
}

/* The posts are anticlockwise. Writes left1, right1, left2, right2, ... into out. */
void count_sides(int n, const long long* x, const long long* y, int q, const long long* ax, const long long* ay, const long long* bx, const long long* by, int* out) {
    int start = 0;
    for (int i = 1; i < n; i++)
        if (y[i] < y[start] || (y[i] == y[start] && x[i] < x[start])) start = i;
    long long* px = (long long*)malloc(n * sizeof(long long));
    long long* py = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        px[i] = x[(start + i) % n];
        py[i] = y[(start + i) % n];
    }
    for (int j = 0; j < q; j++) {
        long long dx = bx[j] - ax[j], dy = by[j] - ay[j], base = dx * ay[j] - dy * ax[j];
        int lowest = first_from(n, px, py, dx, dy), highest = first_from(n, px, py, -dx, -dy);
        int rise = (highest - lowest + n) % n, fall = n - rise;
        int left = rise + 1 - first_at(n, px, py, dx, dy, base, lowest, 0, rise + 1, 1, 0);
        left += first_at(n, px, py, dx, dy, base, highest, 1, fall, -1, 1) - 1;
        int right = first_at(n, px, py, dx, dy, base, lowest, 0, rise + 1, 1, 1);
        right += fall - first_at(n, px, py, dx, dy, base, highest, 1, fall, -1, 0);
        out[2 * j] = left;
        out[2 * j + 1] = right;
    }
    free(px);
    free(py);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* v = (long long*)malloc((2 * (size_t)n + 4 * (size_t)q) * sizeof(long long));
    long long *x = v, *y = v + n, *ax = v + 2 * n, *ay = ax + q, *bx = ay + q, *by = bx + q;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    for (int i = 0; i < q; i++) scanf("%lld %lld %lld %lld", &ax[i], &ay[i], &bx[i], &by[i]);
    int* out = (int*)malloc(2 * (size_t)q * sizeof(int));
    count_sides(n, x, y, q, ax, ay, bx, by, out);
    for (int i = 0; i < q; i++) printf("%d %d\n", out[2 * i], out[2 * i + 1]);
    free(v);
    free(out);
    return 0;
}
