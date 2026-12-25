#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int half_of(long long x, long long y) { return (y > 0 || (y == 0 && x > 0)) ? 0 : 1; }

static int before(long long ax, long long ay, long long bx, long long by) {
    int ha = half_of(ax, ay), hb = half_of(bx, by);
    return ha != hb ? ha < hb : ax * by - ay * bx > 0;
}

static int extreme(const long long* ox, const long long* oy, int n, int base, long long nx, long long ny) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (before(ox[mid], oy[mid], -ny, nx)) lo = mid + 1;
        else hi = mid;
    }
    return (base + lo) % n;
}

static long long side_of(const int* c, int n, int i, long long px, long long py, long long dx, long long dy) {
    int k = (i % n + n) % n;
    return dx * (c[2 * k + 1] - py) - dy * (c[2 * k] - px);
}

/* corners holds x, y of n corners counter-clockwise; runs holds x1, y1, x2, y2 of q runs. Write 1 or 0 to answers. */
void cable_hits(int n, const int* corners, int q, const int* runs, int* answers) {
    long long* ex = (long long*)malloc(n * sizeof(long long));
    long long* ey = (long long*)malloc(n * sizeof(long long));
    long long* ox = (long long*)malloc(n * sizeof(long long));
    long long* oy = (long long*)malloc(n * sizeof(long long));
    int base = 0;
    for (int i = 0; i < n; i++) {
        int next = (i + 1) % n;
        ex[i] = corners[2 * next] - corners[2 * i];
        ey[i] = corners[2 * next + 1] - corners[2 * i + 1];
        if (before(ex[i], ey[i], ex[base], ey[base])) base = i;
    }
    for (int i = 0; i < n; i++) {
        ox[i] = ex[(base + i) % n];
        oy[i] = ey[(base + i) % n];
    }
    for (int r = 0; r < q; r++) {
        long long px = runs[4 * r], py = runs[4 * r + 1], qx = runs[4 * r + 2], qy = runs[4 * r + 3];
        long long dx = qx - px, dy = qy - py;
        int top = extreme(ox, oy, n, base, -dy, dx), bottom = extreme(ox, oy, n, base, dy, -dx);
        int hit = 1;
        if (side_of(corners, n, top, px, py, dx, dy) < 0 || side_of(corners, n, bottom, px, py, dx, dy) > 0) {
            hit = 0;
        } else {
            for (int turn = 0; turn < 2; turn++) {
                int start = turn ? top : bottom, stop = turn ? bottom : top, sign = turn ? -1 : 1;
                int lo = 0, hi = (stop - start + n) % n;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (sign * side_of(corners, n, start + mid, px, py, dx, dy) < 0) lo = mid + 1;
                    else hi = mid;
                }
                int k = start + lo;
                for (int j = k - 2; j < k + 2; j++) {
                    int a = (j + n) % n, b = (j + 1 + n) % n;
                    long long wx = corners[2 * b] - corners[2 * a], wy = corners[2 * b + 1] - corners[2 * a + 1];
                    if (wx * (py - corners[2 * a + 1]) - wy * (px - corners[2 * a]) < 0 &&
                        wx * (qy - corners[2 * a + 1]) - wy * (qx - corners[2 * a]) < 0)
                        hit = 0;
                }
            }
        }
        answers[r] = hit;
    }
    free(ex);
    free(ey);
    free(ox);
    free(oy);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* corners = (int*)malloc(2 * n * sizeof(int));
    int* runs = (int*)malloc(4 * q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < 2 * n; i++) scanf("%d", &corners[i]);
    for (int i = 0; i < 4 * q; i++) scanf("%d", &runs[i]);
    cable_hits(n, corners, q, runs, answers);
    for (int i = 0; i < q; i++) puts(answers[i] ? "YES" : "NO");
    free(corners);
    free(runs);
    free(answers);
    return 0;
}
