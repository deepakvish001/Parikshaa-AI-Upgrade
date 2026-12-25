#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y, d;
} Point;

static long long common(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return llabs(a);
}

static int order(const void* p, const void* q) {
    const Point* a = (const Point*)p;
    const Point* b = (const Point*)q;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    if (a->y != b->y) return a->y < b->y ? -1 : 1;
    return (a->d > b->d) - (a->d < b->d);
}

/* Rope i runs from (ax[i], ay[i]) to (bx[i], by[i]). Returns the number of bells. */
int count_bells(int n, const long long* ax, const long long* ay, const long long* bx, const long long* by) {
    Point* bells = (Point*)malloc(((size_t)n * n + 1) * sizeof(Point));
    int size = 0;
    for (int i = 0; i < n; i++) {
        long long rx = bx[i] - ax[i], ry = by[i] - ay[i];
        for (int j = 0; j < i; j++) {
            long long sx = bx[j] - ax[j], sy = by[j] - ay[j];
            long long den = rx * sy - ry * sx;
            if (den == 0) {
                if ((ax[i] == ax[j] && ay[i] == ay[j]) || (ax[i] == bx[j] && ay[i] == by[j])) {
                    Point p = {ax[i], ay[i], 1};
                    bells[size++] = p;
                }
                if ((bx[i] == ax[j] && by[i] == ay[j]) || (bx[i] == bx[j] && by[i] == by[j])) {
                    Point p = {bx[i], by[i], 1};
                    bells[size++] = p;
                }
                continue;
            }
            long long t = (ax[j] - ax[i]) * sy - (ay[j] - ay[i]) * sx;
            long long u = (ax[j] - ax[i]) * ry - (ay[j] - ay[i]) * rx;
            if (den < 0) {
                den = -den;
                t = -t;
                u = -u;
            }
            if (t < 0 || t > den || u < 0 || u > den) continue;
            long long x = ax[i] * den + rx * t, y = ay[i] * den + ry * t;
            long long g = common(common(x, y), den);
            Point p = {x / g, y / g, den / g};
            bells[size++] = p;
        }
    }
    qsort(bells, size, sizeof(Point), order);
    int count = 0;
    for (int k = 0; k < size; k++) {
        if (k == 0 || order(&bells[k - 1], &bells[k]) != 0) count++;
    }
    free(bells);
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* v = (long long*)malloc(4 * (size_t)n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld %lld", &v[i], &v[n + i], &v[2 * n + i], &v[3 * n + i]);
    printf("%d\n", count_bells(n, v, v + n, v + 2 * n, v + 3 * n));
    free(v);
    return 0;
}
