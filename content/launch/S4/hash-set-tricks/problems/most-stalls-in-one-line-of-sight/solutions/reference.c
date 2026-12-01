#include <stdio.h>
#include <stdlib.h>

/* C has no built-in hash map, so this version reduces every stall to its direction (dx, dy),
   sorts the directions, and counts the longest block of equal ones. */
typedef struct { long long dx, dy; } Dir;

static long long gcd_abs(long long a, long long b) {
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static int cmp(const void *p, const void *q) {
    const Dir *a = p, *b = q;
    if (a->dx != b->dx) return (a->dx > b->dx) - (a->dx < b->dx);
    return (a->dy > b->dy) - (a->dy < b->dy);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Dir *d = malloc(sizeof(Dir) * (size_t)n);
    for (int i = 0; i < n; i++) {
        long long x, y;
        scanf("%lld %lld", &x, &y);
        long long g = gcd_abs(x, y);
        d[i].dx = x / g;
        d[i].dy = y / g;
    }
    qsort(d, (size_t)n, sizeof(Dir), cmp);
    int best = 0, run = 0;
    for (int i = 0; i < n; i++) {
        if (i > 0 && d[i].dx == d[i - 1].dx && d[i].dy == d[i - 1].dy) run++;
        else run = 1;
        if (run > best) best = run;
    }
    printf("%d\n", best);
    free(d);
    return 0;
}
