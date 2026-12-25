#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns how many houses are as far from (ax, ay) as from (bx, by). */
long long tied_houses(long long w, long long h, long long ax, long long ay, long long bx, long long by) {
    long long keep;
    if (llabs(ax - bx) < llabs(ay - by)) {
        keep = w; w = h; h = keep;
        keep = ax; ax = ay; ay = keep;
        keep = bx; bx = by; by = keep;
    }
    if (ax > bx) {
        keep = ax; ax = bx; bx = keep;
        keep = ay; ay = by; by = keep;
    }
    if (ay > by) {
        ay = h - ay;
        by = h - by;
    }
    long long dx = bx - ax, dy = by - ay;
    if ((dx - dy) % 2 != 0) return 0;
    if (dy == 0) return h + 1;
    long long low = ay + 1, high = h - by + 1;
    if (dx == dy) return dx - 1 + (ax + 1) * high + (w - bx + 1) * low;
    return dy - 1 + low + high;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long w, h, ax, ay, bx, by;
        scanf("%lld %lld %lld %lld %lld %lld", &w, &h, &ax, &ay, &bx, &by);
        printf("%lld\n", tied_houses(w, h, ax, ay, bx, by));
    }
    return 0;
}
