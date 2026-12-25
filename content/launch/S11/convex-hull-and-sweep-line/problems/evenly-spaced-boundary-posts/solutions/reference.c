#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
} P;

static long long turn_of(P a, P b, P c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

static long long gcd_of(long long a, long long b) {
    a = llabs(a);
    b = llabs(b);
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static int by_xy(const void* u, const void* v) {
    const P* a = u;
    const P* b = v;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    return (a->y > b->y) - (a->y < b->y);
}

static long long one_path(const P* pts, int n, int backwards) {
    P* path = malloc(n * sizeof(P));
    int m = 0;
    for (int k = 0; k < n; k++) {
        P p = pts[backwards ? n - 1 - k : k];
        while (m >= 2 && turn_of(path[m - 2], path[m - 1], p) < 0) m--;
        path[m++] = p;
    }
    P start = path[0];
    long long step = 0, inner = 0, total = 0;
    for (int i = 1; i < m; i++) {
        P p = path[i];
        long long full = gcd_of(p.x - start.x, p.y - start.y);
        step = gcd_of(step, full);
        if (i + 1 < m && turn_of(start, p, path[i + 1]) == 0) {
            inner++;
            continue;
        }
        total += full / step - 1 - inner;
        start = p;
        step = 0;
        inner = 0;
    }
    free(path);
    return total;
}

long long posts_to_add(int n, const long long* xs, const long long* ys) {
    P* pts = malloc(n * sizeof(P));
    for (int i = 0; i < n; i++) {
        pts[i].x = xs[i];
        pts[i].y = ys[i];
    }
    qsort(pts, n, sizeof(P), by_xy);
    int flat = 1;
    for (int i = 0; i < n; i++)
        if (turn_of(pts[0], pts[n - 1], pts[i]) != 0) flat = 0;
    long long total = one_path(pts, n, 0);
    if (!flat) total += one_path(pts, n, 1);
    free(pts);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* xs = malloc(n * sizeof(long long));
    long long* ys = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    printf("%lld\n", posts_to_add(n, xs, ys));
    return 0;
}
