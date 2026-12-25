#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int turn_of(long long ax, long long ay, long long bx, long long by, long long cx, long long cy) {
    long long v = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    return (v > 0) - (v < 0);
}

static long long lower(long long a, long long b) {
    return a < b ? a : b;
}

static long long upper(long long a, long long b) {
    return a > b ? a : b;
}

/* finds the first two sides that meet where they should not; returns 0 when there are none */
static int bad_pair(int n, const long long* x, const long long* y, int* first, int* second) {
    for (int i = 0; i < n; i++) {
        int i1 = (i + 1) % n, i2 = (i + 2) % n;
        long long ax = x[i], ay = y[i], bx = x[i1], by = y[i1];
        *first = i;
        *second = i1;
        if (turn_of(ax, ay, bx, by, x[i2], y[i2]) == 0 && (ax - bx) * (x[i2] - bx) + (ay - by) * (y[i2] - by) > 0) return 1;
        for (int j = i + 2; j < n - (i == 0); j++) {
            int j1 = (j + 1) % n;
            long long px = x[j], py = y[j], qx = x[j1], qy = y[j1];
            if (lower(px, qx) > upper(ax, bx) || upper(px, qx) < lower(ax, bx)) continue;
            if (lower(py, qy) > upper(ay, by) || upper(py, qy) < lower(ay, by)) continue;
            if (turn_of(ax, ay, bx, by, px, py) * turn_of(ax, ay, bx, by, qx, qy) > 0) continue;
            if (turn_of(px, py, qx, qy, ax, ay) * turn_of(px, py, qx, qy, bx, by) > 0) continue;
            *second = j;
            return 1;
        }
    }
    return 0;
}

static void exchange(long long* a, int i, int j) {
    long long t = a[i];
    a[i] = a[j];
    a[j] = t;
}

/* Corner i of the list is (x[i], y[i]). Returns 0, k or -1. */
int swapped_pair(int n, long long* x, long long* y) {
    int s, t, u, v;
    if (!bad_pair(n, x, y, &s, &t)) return 0;
    char* near = (char*)calloc(n, 1);
    for (int step = -1; step <= 1; step++) {
        near[(s + step + n) % n] = 1;
        near[(t + step + n) % n] = 1;
    }
    int answer = -1;
    for (int k = 0; k < n && answer < 0; k++) {
        if (!near[k]) continue;
        int other = (k + 1) % n;
        exchange(x, k, other);
        exchange(y, k, other);
        if (!bad_pair(n, x, y, &u, &v)) answer = k + 1;
        exchange(x, k, other);
        exchange(y, k, other);
    }
    free(near);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%d\n", swapped_pair(n, x, y));
    free(x);
    free(y);
    return 0;
}
