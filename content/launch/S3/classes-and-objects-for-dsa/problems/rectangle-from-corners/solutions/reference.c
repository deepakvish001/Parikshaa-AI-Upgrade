#include <stdio.h>

/* A plain struct and two functions; long long because the area can reach 10^18. */
typedef struct {
    long long x1, y1, x2, y2;
} Rect;

long long area(Rect r) { return (r.x2 - r.x1) * (r.y2 - r.y1); }
long long perimeter(Rect r) { return 2 * ((r.x2 - r.x1) + (r.y2 - r.y1)); }

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        Rect r;
        if (scanf("%lld %lld %lld %lld", &r.x1, &r.y1, &r.x2, &r.y2) != 4) return 0;
        printf("%lld %lld\n", area(r), perimeter(r));
    }
    return 0;
}
