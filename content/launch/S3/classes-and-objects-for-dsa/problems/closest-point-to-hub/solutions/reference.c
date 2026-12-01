#include <stdio.h>
#include <stdlib.h>

/* qsort needs a compare function that returns <0, 0 or >0. Compare with < and >, never by subtracting:
   a difference of two distances can pass the range of int. */
typedef struct {
    long long x, y, d;
} Point;

static int cmp(const void *pa, const void *pb) {
    const Point *a = pa, *b = pb;
    if (a->d != b->d) return a->d < b->d ? -1 : 1;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    if (a->y != b->y) return a->y < b->y ? -1 : 1;
    return 0;
}

int main(void) {
    long long hx, hy;
    int n;
    if (scanf("%lld %lld %d", &hx, &hy, &n) != 3) return 0;
    Point *p = malloc(sizeof(Point) * (size_t)n);
    for (int i = 0; i < n; i++) {
        if (scanf("%lld %lld", &p[i].x, &p[i].y) != 2) return 0;
        p[i].d = llabs(p[i].x - hx) + llabs(p[i].y - hy);
    }
    qsort(p, (size_t)n, sizeof(Point), cmp);
    char *out = malloc((size_t)n * 25 + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += sprintf(out + len, "%lld %lld\n", p[i].x, p[i].y);
    fwrite(out, 1, len, stdout);
    free(p);
    free(out);
    return 0;
}
