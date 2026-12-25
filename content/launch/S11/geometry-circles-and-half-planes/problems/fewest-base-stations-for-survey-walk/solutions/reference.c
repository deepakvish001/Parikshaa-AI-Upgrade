#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static unsigned long long seed = 88172645463325252ULL;

/* Is the smallest circle around (x, y)[from..to) at most R? Exact 64-bit integers. */
static int fits(const int* x, const int* y, int from, int to, long long R, int* sx, int* sy) {
    int m = to - from;
    memcpy(sx, x + from, m * sizeof(int));
    memcpy(sy, y + from, m * sizeof(int));
    for (int i = m - 1; i > 0; i--) {
        seed ^= seed << 13;
        seed ^= seed >> 7;
        seed ^= seed << 17;
        int j = (int)(seed % (unsigned long long)(i + 1));
        int tx = sx[i], ty = sy[i];
        sx[i] = sx[j];
        sy[i] = sy[j];
        sx[j] = tx;
        sy[j] = ty;
    }
    long long ax = sx[0], ay = sy[0], d = 1, ux = 0, uy = 0;
    for (int i = 1; i < m; i++) {
        long long qx = sx[i] - ax, qy = sy[i] - ay;
        if (d * (qx * qx + qy * qy) <= 2 * (qx * ux + qy * uy)) continue;
        ax = sx[i];
        ay = sy[i];
        d = 1;
        ux = 0;
        uy = 0;
        for (int j = 0; j < i; j++) {
            long long bx = sx[j] - ax, by = sy[j] - ay, b2 = bx * bx + by * by;
            if (d * b2 <= 2 * (bx * ux + by * uy)) continue;
            d = 2;
            ux = bx;
            uy = by;
            for (int k = 0; k < j; k++) {
                long long cx = sx[k] - ax, cy = sy[k] - ay, c2 = cx * cx + cy * cy;
                if (d * c2 <= 2 * (cx * ux + cy * uy)) continue;
                d = 2 * (bx * cy - by * cx);
                ux = cy * b2 - by * c2;
                uy = bx * c2 - cx * b2;
                if (d < 0) {
                    d = -d;
                    ux = -ux;
                    uy = -uy;
                }
            }
        }
        if (ux * ux + uy * uy > R * R * d * d) return 0;
    }
    return 1;
}

/* (x[i], y[i]) are the pegs in order, R is the range. Returns the number of stations. */
int fewest_stations(int R, int n, const int* x, const int* y) {
    int* sx = (int*)malloc(n * sizeof(int));
    int* sy = (int*)malloc(n * sizeof(int));
    int start = 0, stations = 0;
    while (start < n) {
        int end = start + 1, step = 1;
        while (end + step <= n && fits(x, y, start, end + step, R, sx, sy)) {
            end += step;
            step *= 2;
        }
        for (step /= 2; step > 0; step /= 2) {
            if (end + step <= n && fits(x, y, start, end + step, R, sx, sy)) end += step;
        }
        stations++;
        start = end;
    }
    free(sx);
    free(sy);
    return stations;
}

int main(void) {
    int n, R;
    if (scanf("%d %d", &n, &R) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%d\n", fewest_stations(R, n, x, y));
    free(x);
    free(y);
    return 0;
}
