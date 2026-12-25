#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
} P;

static int by_xy(const void* u, const void* v) {
    const P* a = u;
    const P* b = v;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    return (a->y > b->y) - (a->y < b->y);
}

void drain_heights(int n, const long long* xs, const long long* ys, int q, const long long* asks, double* heights) {
    P* pts = malloc(n * sizeof(P));
    P* low = malloc(n * sizeof(P));
    for (int i = 0; i < n; i++) {
        pts[i].x = xs[i];
        pts[i].y = ys[i];
    }
    qsort(pts, n, sizeof(P), by_xy);
    int m = 0;
    for (int i = 0; i < n; i++) {
        P p = pts[i];
        if (m > 0 && low[m - 1].x == p.x) continue;
        while (m >= 2) {
            P a = low[m - 2], b = low[m - 1];
            if ((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x) > 0) break;
            m--;
        }
        low[m++] = p;
    }
    for (int k = 0; k < q; k++) {
        long long X = asks[k];
        int lo = 0, hi = m;
        while (hi - lo > 1) {
            int mid = (lo + hi) / 2;
            if (low[mid].x <= X) lo = mid;
            else hi = mid;
        }
        double h = low[lo].y;
        if (low[lo].x != X) {
            P a = low[lo], b = low[lo + 1];
            h = a.y + (double)(b.y - a.y) * (X - a.x) / (b.x - a.x);
        }
        heights[k] = h;
    }
    free(pts);
    free(low);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* xs = malloc(n * sizeof(long long));
    long long* ys = malloc(n * sizeof(long long));
    long long* asks = malloc(q * sizeof(long long));
    double* heights = malloc(q * sizeof(double));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    for (int i = 0; i < q; i++) scanf("%lld", &asks[i]);
    drain_heights(n, xs, ys, q, asks, heights);
    for (int i = 0; i < q; i++) printf("%.9f\n", heights[i]);
    return 0;
}
