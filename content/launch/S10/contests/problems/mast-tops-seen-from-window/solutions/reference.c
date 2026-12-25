#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long dx, dy, g, h; } Ray;

static long long common(long long a, long long b) {
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static int by_ray(const void* p, const void* q) {
    const Ray* a = (const Ray*)p;
    const Ray* b = (const Ray*)q;
    if (a->dx != b->dx) return a->dx < b->dx ? -1 : 1;
    if (a->dy != b->dy) return a->dy < b->dy ? -1 : 1;
    return a->g < b->g ? -1 : (a->g > b->g ? 1 : 0);
}

/* mast i is at (x[i], y[i]) with height h[i]. Returns how many tops are seen from (0, 0). */
int visible_tops(int n, const long long* x, const long long* y, const long long* h) {
    Ray* rays = (Ray*)malloc(n * sizeof(Ray));
    for (int i = 0; i < n; i++) {
        long long g = common(llabs(x[i]), llabs(y[i]));
        rays[i].dx = x[i] / g;
        rays[i].dy = y[i] / g;
        rays[i].g = g;
        rays[i].h = h[i];
    }
    qsort(rays, n, sizeof(Ray), by_ray);
    int seen = 0;
    long long best_h = 0, best_g = 1;
    for (int i = 0; i < n; i++) {
        if (i == 0 || rays[i].dx != rays[i - 1].dx || rays[i].dy != rays[i - 1].dy) {
            best_h = 0;
            best_g = 1;
        }
        if (rays[i].h * best_g > best_h * rays[i].g) {
            seen++;
            best_h = rays[i].h;
            best_g = rays[i].g;
        }
    }
    free(rays);
    return seen;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    long long* h = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &x[i], &y[i], &h[i]);
    printf("%d\n", visible_tops(n, x, y, h));
    free(x);
    free(y);
    free(h);
    return 0;
}
