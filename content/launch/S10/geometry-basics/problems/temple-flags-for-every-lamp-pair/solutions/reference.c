#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long a, b;
} Point;

static int by_angle(const void* p, const void* q) {
    const Point* s = (const Point*)p;
    const Point* t = (const Point*)q;
    long long c = s->a * t->b - s->b * t->a;
    return (c < 0) - (c > 0);
}

/* Post i is at (x[i], y[i]). Returns the sum of twice the areas of all flags. */
long long total_cloth(int n, const int* x, const int* y) {
    Point* points = (Point*)malloc(n * sizeof(Point));
    for (int i = 0; i < n; i++) {
        long long a = x[i], b = y[i];
        if (b < 0 || (b == 0 && a < 0)) {
            a = -a;
            b = -b;
        }
        points[i].a = a;
        points[i].b = b;
    }
    qsort(points, n, sizeof(Point), by_angle);
    long long total = 0, sx = 0, sy = 0;
    for (int i = 0; i < n; i++) {
        total += sx * points[i].b - sy * points[i].a;
        sx += points[i].a;
        sy += points[i].b;
    }
    free(points);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", total_cloth(n, x, y));
    free(x);
    free(y);
    return 0;
}
