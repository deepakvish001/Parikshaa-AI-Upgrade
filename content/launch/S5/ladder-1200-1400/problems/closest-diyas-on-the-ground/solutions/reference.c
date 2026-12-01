#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

typedef struct { long long x, y; } Pt;

static Pt *a, *tmp, *strip;

static long long sq(long long v) { return v * v; }

static int by_x(const void* p, const void* q) {
    const Pt *u = p, *v = q;
    if (u->x != v->x) return (u->x > v->x) - (u->x < v->x);
    return (u->y > v->y) - (u->y < v->y);
}

/* a[lo..hi) sorted by x on entry, by y on return; returns the smallest squared distance. */
static long long closest(int lo, int hi) {
    int n = hi - lo;
    if (n <= 3) {
        long long best = LLONG_MAX;
        for (int i = lo; i < hi; i++)
            for (int j = i + 1; j < hi; j++) {
                long long d = sq(a[i].x - a[j].x) + sq(a[i].y - a[j].y);
                if (d < best) best = d;
            }
        for (int i = lo + 1; i < hi; i++)
            for (int j = i; j > lo && a[j - 1].y > a[j].y; j--) { Pt t = a[j]; a[j] = a[j - 1]; a[j - 1] = t; }
        return best;
    }
    int mid = lo + n / 2;
    long long midx = a[mid].x;
    long long bl = closest(lo, mid), br = closest(mid, hi);
    long long best = bl < br ? bl : br;
    int i = lo, j = mid, k = lo;
    while (i < mid && j < hi) tmp[k++] = (a[i].y <= a[j].y) ? a[i++] : a[j++];
    while (i < mid) tmp[k++] = a[i++];
    while (j < hi) tmp[k++] = a[j++];
    for (k = lo; k < hi; k++) a[k] = tmp[k];
    int m = 0;
    for (k = lo; k < hi; k++)
        if (sq(a[k].x - midx) < best) strip[m++] = a[k];
    for (i = 0; i < m; i++)
        for (j = i + 1; j < m; j++) {
            long long dy = strip[j].y - strip[i].y;
            if (dy * dy >= best) break;
            long long d = sq(strip[j].x - strip[i].x) + dy * dy;
            if (d < best) best = d;
        }
    return best;
}

long long closest_pair(Pt* pts, int n) {
    a = pts;
    tmp = malloc(sizeof(Pt) * n);
    strip = malloc(sizeof(Pt) * n);
    qsort(a, n, sizeof(Pt), by_x);
    long long best = closest(0, n);
    free(tmp);
    free(strip);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Pt* pts = malloc(sizeof(Pt) * n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &pts[i].x, &pts[i].y);
    printf("%lld\n", closest_pair(pts, n));
    free(pts);
    return 0;
}
