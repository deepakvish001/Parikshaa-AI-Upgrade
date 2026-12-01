#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we sort 3 times: by x, by y, and by (x, y). Each run of equal keys of
   length c gives c * (c - 1) / 2 pairs. Pairs on 1 line: same x + same y; the pairs at the very
   same spot were counted in both, and they are not pairs at all, so they come off twice. */
typedef struct { long long x, y; } P;

static int byx(const void *a, const void *b) {
    const P *p = a, *q = b;
    return (p->x > q->x) - (p->x < q->x);
}
static int byy(const void *a, const void *b) {
    const P *p = a, *q = b;
    return (p->y > q->y) - (p->y < q->y);
}
static int byxy(const void *a, const void *b) {
    const P *p = a, *q = b;
    if (p->x != q->x) return (p->x > q->x) - (p->x < q->x);
    return (p->y > q->y) - (p->y < q->y);
}

static long long runs(P *a, int n, int (*same)(const P *, const P *)) {
    long long total = 0;
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && same(&a[i], &a[j])) j++;
        long long c = j - i;
        total += c * (c - 1) / 2;
        i = j;
    }
    return total;
}
static int sx(const P *p, const P *q) { return p->x == q->x; }
static int sy(const P *p, const P *q) { return p->y == q->y; }
static int sxy(const P *p, const P *q) { return p->x == q->x && p->y == q->y; }

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    P *a = malloc(sizeof(P) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &a[i].x, &a[i].y);
    qsort(a, (size_t)n, sizeof(P), byx);
    long long onX = runs(a, n, sx);
    qsort(a, (size_t)n, sizeof(P), byy);
    long long onY = runs(a, n, sy);
    qsort(a, (size_t)n, sizeof(P), byxy);
    long long spot = runs(a, n, sxy);
    printf("%lld\n", onX + onY - 2 * spot);
    free(a);
    return 0;
}
