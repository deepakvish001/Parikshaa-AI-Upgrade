#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static double cx, cy, r2, best;

static int has(const int* p) {
    return (p[0] - cx) * (p[0] - cx) + (p[1] - cy) * (p[1] - cy) <= r2 * 1.0000000001 + 1e-7;
}

/* Smallest circle of n points (pairs in p) already in random order; fills rim, returns its size. */
static int circle_of(const int* p, int n, int* rim) {
    int count = 1;
    cx = p[0];
    cy = p[1];
    r2 = 0;
    rim[0] = 0;
    for (int i = 1; i < n; i++) {
        const int* a = p + 2 * i;
        if (has(a)) continue;
        cx = a[0];
        cy = a[1];
        r2 = 0;
        rim[0] = i;
        count = 1;
        for (int j = 0; j < i; j++) {
            if (has(p + 2 * j)) continue;
            double bx = p[2 * j] - a[0], by = p[2 * j + 1] - a[1], b2 = bx * bx + by * by;
            cx = a[0] + bx / 2;
            cy = a[1] + by / 2;
            r2 = b2 / 4;
            rim[1] = j;
            count = 2;
            for (int t = 0; t < j; t++) {
                if (has(p + 2 * t)) continue;
                double dx = p[2 * t] - a[0], dy = p[2 * t + 1] - a[1], c2 = dx * dx + dy * dy;
                double d = 2 * (bx * dy - by * dx);
                if (d == 0) continue;
                double ux = (dy * b2 - by * c2) / d, uy = (bx * c2 - dx * b2) / d;
                cx = a[0] + ux;
                cy = a[1] + uy;
                r2 = ux * ux + uy * uy;
                rim[2] = t;
                count = 3;
            }
        }
    }
    return count;
}

static void search(const int* p, int n, int left) {
    int rim[3];
    int count = circle_of(p, n, rim);
    if (r2 < best) best = r2;
    if (left == 0) return;
    int* front = (int*)malloc(2 * n * sizeof(int));
    int* rest = (int*)malloc(2 * (n - 1) * sizeof(int));
    memcpy(front, p, 2 * n * sizeof(int));
    for (int a = 0; a < count; a++) {
        for (int b = a + 1; b < count; b++) {
            if (rim[b] < rim[a]) {
                int t = rim[a];
                rim[a] = rim[b];
                rim[b] = t;
            }
        }
        int tx = front[2 * a], ty = front[2 * a + 1];
        front[2 * a] = front[2 * rim[a]];
        front[2 * a + 1] = front[2 * rim[a] + 1];
        front[2 * rim[a]] = tx;
        front[2 * rim[a] + 1] = ty;
    }
    for (int s = 0; s < count; s++) {
        memcpy(rest, front, 2 * s * sizeof(int));
        memcpy(rest + 2 * s, front + 2 * (s + 1), 2 * (n - 1 - s) * sizeof(int));
        search(rest, n - 1, left - 1);
    }
    free(front);
    free(rest);
}

/* p holds n buoys as x, y pairs (it may be reordered); k may stay dark. Returns the smallest range. */
double smallest_range(int k, int n, int* p) {
    unsigned long long seed = 88172645463325252ULL;
    for (int i = n - 1; i > 0; i--) {
        seed ^= seed << 13;
        seed ^= seed >> 7;
        seed ^= seed << 17;
        int j = (int)(seed % (unsigned long long)(i + 1));
        int tx = p[2 * i], ty = p[2 * i + 1];
        p[2 * i] = p[2 * j];
        p[2 * i + 1] = p[2 * j + 1];
        p[2 * j] = tx;
        p[2 * j + 1] = ty;
    }
    best = 1e18;
    search(p, n, k);
    return sqrt(best);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* p = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 2 * n; i++) scanf("%d", &p[i]);
    printf("%.9f\n", smallest_range(k, n, p));
    free(p);
    return 0;
}
