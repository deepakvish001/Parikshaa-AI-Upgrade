#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long *X, *Y, *WX, *WY;
static int N;

static int sea(int k, long long px, long long py) {
    k %= N;
    int j = (k + 1) % N;
    return (X[j] - X[k]) * (py - Y[k]) - (Y[j] - Y[k]) * (px - X[k]) < 0;
}

static int half_of(long long x, long long y) {
    long long c = WX[0] * y - WY[0] * x;
    return (c > 0 || (c == 0 && WX[0] * x + WY[0] * y > 0)) ? 0 : 1;
}

/* island: n corners (ix, iy) counter-clockwise; boats: m points (bx, by). Return the number of boats, or -1. */
int fewest_lamps(int n, const long long* ix, const long long* iy, int m, const long long* bx, const long long* by) {
    N = n;
    X = malloc(n * sizeof *X);
    Y = malloc(n * sizeof *Y);
    WX = malloc(n * sizeof *WX);
    WY = malloc(n * sizeof *WY);
    for (int i = 0; i < n; i++) X[i] = ix[i], Y[i] = iy[i];
    long long gx = X[0] + X[n / 3] + X[2 * n / 3], gy = Y[0] + Y[n / 3] + Y[2 * n / 3];
    for (int i = 0; i < n; i++) WX[i] = 3 * X[i] - gx, WY[i] = 3 * Y[i] - gy;
    int size = 2 * n + 1;
    int* reach = calloc(size, sizeof *reach);
    for (int b = 0; b < m; b++) {
        long long px = bx[b], py = by[b];
        int s;
        if (sea(0, px, py)) s = 0;
        else if (sea(n - 1, px, py)) s = n - 1;
        else {
            int lo = 1, hi = n - 2;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                if ((X[mid] - X[0]) * (py - Y[0]) - (Y[mid] - Y[0]) * (px - X[0]) >= 0) lo = mid;
                else hi = mid - 1;
            }
            if (!sea(lo, px, py)) continue;
            s = lo;
        }
        long long dx = gx - 3 * px, dy = gy - 3 * py;
        int hd = half_of(dx, dy);
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            int hm = half_of(WX[mid], WY[mid]);
            if (hm < hd || (hm == hd && WX[mid] * dy - WY[mid] * dx >= 0)) lo = mid;
            else hi = mid - 1;
        }
        int h = lo;
        lo = 1, hi = (s - h + n) % n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sea(h + mid, px, py)) hi = mid;
            else lo = mid + 1;
        }
        int first = (h + lo) % n;
        lo = 0, hi = (h - s + n) % n - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (sea(s + mid, px, py)) lo = mid;
            else hi = mid - 1;
        }
        int len = (s + lo - first + n) % n + 1;
        if (first + len > reach[first]) reach[first] = first + len;
        int again = first + n + len < 2 * n ? first + n + len : 2 * n;
        if (again > reach[first + n]) reach[first + n] = again;
        if (first + len - n > reach[0]) reach[0] = first + len - n;
    }
    int far = 0;
    for (int i = 0; i < size; i++) {
        if (i > far) far = i;
        if (reach[i] > far) far = reach[i];
        reach[i] = far < 2 * n ? far : 2 * n;
    }
    int levels = 1;
    while ((1 << levels) <= 2 * n) levels++;
    int* jump = malloc((size_t)levels * size * sizeof *jump);
    memcpy(jump, reach, size * sizeof *jump);
    for (int level = 1; level < levels; level++) {
        int* prev = jump + (size_t)(level - 1) * size;
        for (int i = 0; i < size; i++) prev[size + i] = prev[prev[i]];
    }
    int best = -1;
    for (int start = 0; start < n; start++) {
        int cur = start, used = 0, goal = start + n;
        for (int level = levels - 1; level >= 0; level--) {
            int next_pos = jump[(size_t)level * size + cur];
            if (next_pos < goal) cur = next_pos, used += 1 << level;
        }
        if (reach[cur] >= goal && (best < 0 || used + 1 < best)) best = used + 1;
    }
    free(jump);
    free(reach);
    free(X);
    free(Y);
    free(WX);
    free(WY);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* ix = malloc(n * sizeof *ix);
    long long* iy = malloc(n * sizeof *iy);
    long long* bx = malloc(m * sizeof *bx);
    long long* by = malloc(m * sizeof *by);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &ix[i], &iy[i]);
    for (int i = 0; i < m; i++) scanf("%lld %lld", &bx[i], &by[i]);
    printf("%d\n", fewest_lamps(n, ix, iy, m, bx, by));
    free(ix);
    free(iy);
    free(bx);
    free(by);
    return 0;
}
