#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
} P;

static long long turn_of(P a, P b, P c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

static int by_xy(const void* u, const void* v) {
    const P* a = u;
    const P* b = v;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    return (a->y > b->y) - (a->y < b->y);
}

static long long along(const P* h, int m, P a, long long ex, long long ey, int k) {
    return ex * (h[k % m].x - a.x) + ey * (h[k % m].y - a.y);
}

static long long high(const P* h, int m, P a, long long ex, long long ey, int k) {
    return ex * (h[k % m].y - a.y) - ey * (h[k % m].x - a.x);
}

double shortest_wall(int n, const long long* xs, const long long* ys) {
    P* pts = malloc(n * sizeof(P));
    P* h = malloc((2 * n + 2) * sizeof(P));
    for (int i = 0; i < n; i++) pts[i] = (P){xs[i], ys[i]};
    qsort(pts, n, sizeof(P), by_xy);
    int m = 0;
    for (int pass = 0; pass < 2; pass++) {
        int base = m;
        for (int k = 0; k < n; k++) {
            P p = pts[pass == 0 ? k : n - 1 - k];
            while (m >= base + 2 && turn_of(h[m - 2], h[m - 1], p) <= 0) m--;
            h[m++] = p;
        }
        m--;
    }
    double best = 1e30;
    if (m == 2) best = hypot((double)(h[1].x - h[0].x), (double)(h[1].y - h[0].y));
    int front = 1, far = 1, back = 1;
    for (int i = 0; m > 2 && i < m; i++) {
        P a = h[i];
        long long ex = h[(i + 1) % m].x - a.x, ey = h[(i + 1) % m].y - a.y;
        while (along(h, m, a, ex, ey, front + 1) >= along(h, m, a, ex, ey, front)) front++;
        if (i == 0) far = front;
        while (high(h, m, a, ex, ey, far + 1) >= high(h, m, a, ex, ey, far)) far++;
        if (i == 0) back = far;
        while (along(h, m, a, ex, ey, back + 1) <= along(h, m, a, ex, ey, back)) back++;
        double value = (along(h, m, a, ex, ey, front) - along(h, m, a, ex, ey, back) + 2 * high(h, m, a, ex, ey, far)) / hypot((double)ex, (double)ey);
        if (value < best) best = value;
    }
    free(pts);
    free(h);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* xs = malloc(n * sizeof(long long));
    long long* ys = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    printf("%.9f\n", shortest_wall(n, xs, ys));
    return 0;
}
