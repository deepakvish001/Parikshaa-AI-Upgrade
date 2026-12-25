#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long a, b; int side; } Ray;
static int by_line(const void* p, const void* q) {
    const Ray* u = (const Ray*)p;
    const Ray* v = (const Ray*)q;
    if (u->a != v->a) return u->a < v->a ? -1 : 1;
    if (u->b != v->b) return u->b < v->b ? -1 : 1;
    return 0;
}
/* x[i], y[i] is the spot of scout i. Returns the number of blocked pairs. */
long long blocked_pairs(int n, long long fx, long long fy, const long long* x, const long long* y) {
    Ray* r = (Ray*)malloc(n * sizeof(Ray));
    for (int i = 0; i < n; i++) {
        long long dx = x[i] - fx, dy = y[i] - fy;
        long long a = llabs(dx), b = llabs(dy);
        while (b != 0) {
            long long t = a % b;
            a = b;
            b = t;
        }
        dx /= a;
        dy /= a;
        int side = (dx > 0 || (dx == 0 && dy > 0)) ? 1 : 0;
        r[i].a = side ? dx : -dx;
        r[i].b = side ? dy : -dy;
        r[i].side = side;
    }
    qsort(r, n, sizeof(Ray), by_line);
    long long total = 0, count[2] = {0, 0};
    for (int i = 0; i < n; i++) {
        if (i > 0 && by_line(&r[i - 1], &r[i]) != 0) count[0] = count[1] = 0;
        total += count[1 - r[i].side];
        count[r[i].side]++;
    }
    free(r);
    return total;
}

int main(void) {
    int n;
    long long fx, fy;
    if (scanf("%d %lld %lld", &n, &fx, &fy) != 3) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%lld\n", blocked_pairs(n, fx, fy, x, y));
    free(x);
    free(y);
    return 0;
}
