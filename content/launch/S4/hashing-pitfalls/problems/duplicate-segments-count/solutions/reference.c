#include <stdio.h>
#include <stdlib.h>

typedef struct { long long a, b; } Seg;

static int cmp_seg(const void* p, const void* q) {
    const Seg* s = p;
    const Seg* t = q;
    if (s->a != t->a) return (s->a > t->a) - (s->a < t->a);
    return (s->b > t->b) - (s->b < t->b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    const long long OFF = 1000000000LL, W = 2000000001LL;
    Seg* s = malloc(sizeof(Seg) * n);
    for (int i = 0; i < n; i++) {
        long long x1, y1, x2, y2;
        scanf("%lld %lld %lld %lld", &x1, &y1, &x2, &y2);
        long long p = (x1 + OFF) * W + (y1 + OFF);
        long long q = (x2 + OFF) * W + (y2 + OFF);
        if (q < p) { long long t = p; p = q; q = t; }
        s[i].a = p;
        s[i].b = q;
    }
    /* No hash map in C: sort the normalised segments, then every group of c equal ones gives
       c * (c - 1) / 2 pairs. */
    qsort(s, n, sizeof(Seg), cmp_seg);
    long long pairs = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && s[j].a == s[i].a && s[j].b == s[i].b) j++;
        long long c = j - i;
        pairs += c * (c - 1) / 2;
        i = j;
    }
    printf("%lld\n", pairs);
    return 0;
}
