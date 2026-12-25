#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
} Dir;

static int upper_side(const Dir* d) {
    return d->y > 0 || (d->y == 0 && d->x > 0) ? 0 : 1;
}

static int turn(const void* p, const void* q) {
    const Dir *u = (const Dir*)p, *v = (const Dir*)q;
    if (upper_side(u) != upper_side(v)) return upper_side(u) - upper_side(v);
    long long c = u->x * v->y - u->y * v->x;
    return c > 0 ? -1 : (c < 0 ? 1 : 0);
}

/* Returns the fewest sacks that can make the blend (X, Y), or -1. */
int fewest_sacks(int n, const long long* xs, const long long* ys, long long X, long long Y) {
    static Dir dirs[40005];
    for (int i = 0; i < n; i++) {
        dirs[i].x = xs[i] - X;
        dirs[i].y = ys[i] - Y;
        if (dirs[i].x == 0 && dirs[i].y == 0) return 1;
    }
    qsort(dirs, n, sizeof(Dir), turn);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || turn(&dirs[m - 1], &dirs[i]) != 0) dirs[m++] = dirs[i];
    for (int i = 0; i < m; i++) {
        Dir back = {-dirs[i].x, -dirs[i].y};
        if (bsearch(&back, dirs, m, sizeof(Dir), turn)) return 2;
    }
    for (int i = 0; i < m; i++) {
        Dir u = dirs[(i + m - 1) % m], v = dirs[i];
        if (u.x * v.y - u.y * v.x <= 0) return -1;
    }
    return 3;
}

int main(void) {
    static long long xs[40005], ys[40005];
    int n;
    long long X, Y;
    if (scanf("%d %lld %lld", &n, &X, &Y) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    printf("%d\n", fewest_sacks(n, xs, ys, X, Y));
    return 0;
}
