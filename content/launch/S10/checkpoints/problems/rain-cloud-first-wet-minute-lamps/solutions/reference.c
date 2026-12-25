#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long s, u; } Pt;
static int by_place(const void* a, const void* b) {
    const Pt* p = (const Pt*)a;
    const Pt* r = (const Pt*)b;
    if (p->s != r->s) return p->s < r->s ? -1 : 1;
    return p->u < r->u ? -1 : p->u > r->u;
}
static int chain_of(const Pt* points, int n, int sign, Pt* hull) {
    Pt* best = (Pt*)malloc(n * sizeof(Pt));
    int count = 0, size = 0;
    for (int i = 0; i < n; i++) {
        if (count == 0 || best[count - 1].s != points[i].s) best[count++] = points[i];
        else if (sign * points[i].u < sign * best[count - 1].u) best[count - 1] = points[i];
    }
    for (int i = 0; i < count; i++) {
        Pt p = best[i];
        while (size > 1) {
            Pt a = hull[size - 2], c = hull[size - 1];
            long long turn = (c.s - a.s) * (p.u - a.u) - (c.u - a.u) * (p.s - a.s);
            if (sign * turn > 0) break;
            size--;
        }
        hull[size++] = p;
    }
    free(best);
    return size;
}
static void cut_at(const Pt* hull, int size, long long s, long long* value, long long* width) {
    int lo = 0, hi = size - 2;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (hull[mid].s <= s) lo = mid;
        else hi = mid - 1;
    }
    *width = hull[lo + 1].s - hull[lo].s;
    *value = hull[lo].u * *width + (hull[lo + 1].u - hull[lo].u) * (s - hull[lo].s);
}
static long long floor_div(long long a, long long b) {
    return a / b - (a % b != 0 && a < 0);
}
/* Corners (cx[i], cy[i]) are counter-clockwise. Writes the first wet minute of each lamp, or -1. */
void first_wet(int n, const long long* cx, const long long* cy, long long vx, long long vy, int q, const long long* lx, const long long* ly, long long* answers) {
    Pt* points = (Pt*)malloc(n * sizeof(Pt));
    Pt* low = (Pt*)malloc(n * sizeof(Pt));
    Pt* high = (Pt*)malloc(n * sizeof(Pt));
    for (int i = 0; i < n; i++) {
        points[i].s = vx * cy[i] - vy * cx[i];
        points[i].u = vx * cx[i] + vy * cy[i];
    }
    qsort(points, n, sizeof(Pt), by_place);
    int low_size = chain_of(points, n, 1, low), high_size = chain_of(points, n, -1, high);
    long long speed = vx * vx + vy * vy;
    for (int j = 0; j < q; j++) {
        long long s = vx * ly[j] - vy * lx[j], u = vx * lx[j] + vy * ly[j];
        answers[j] = -1;
        if (s < low[0].s || s > low[low_size - 1].s) continue;
        long long bottom, width, top, span;
        cut_at(low, low_size, s, &bottom, &width);
        cut_at(high, high_size, s, &top, &span);
        long long first = -floor_div(top - u * span, speed * span);
        if (first < 0) first = 0;
        long long last = floor_div(u * width - bottom, speed * width);
        if (first <= last) answers[j] = first;
    }
    free(points);
    free(low);
    free(high);
}

int main(void) {
    int n, q;
    long long vx, vy;
    static long long cx[30005], cy[30005], lx[30005], ly[30005], answers[30005];
    if (scanf("%d %d %lld %lld", &n, &q, &vx, &vy) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &cx[i], &cy[i]);
    for (int i = 0; i < q; i++) scanf("%lld %lld", &lx[i], &ly[i]);
    first_wet(n, cx, cy, vx, vy, q, lx, ly, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
