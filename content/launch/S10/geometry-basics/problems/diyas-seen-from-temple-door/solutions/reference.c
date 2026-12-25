#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long a, b, g;
    int h;
} Lamp;

static int by_ray(const void* p, const void* q) {
    const Lamp* s = (const Lamp*)p;
    const Lamp* t = (const Lamp*)q;
    if (s->a != t->a) return s->a < t->a ? -1 : 1;
    if (s->b != t->b) return s->b < t->b ? -1 : 1;
    return (s->g > t->g) - (s->g < t->g);
}

/* Lamp i is at (x[i], y[i]) with height h[i]. Returns how many lamps are seen. */
int count_seen(int n, const long long* x, const long long* y, const int* h) {
    Lamp* lamps = (Lamp*)malloc(n * sizeof(Lamp));
    for (int i = 0; i < n; i++) {
        long long a = llabs(x[i]), b = llabs(y[i]);
        while (b != 0) {
            long long t = a % b;
            a = b;
            b = t;
        }
        lamps[i].a = x[i] / a;
        lamps[i].b = y[i] / a;
        lamps[i].g = a;
        lamps[i].h = h[i];
    }
    qsort(lamps, n, sizeof(Lamp), by_ray);
    int seen = 0, tallest = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || lamps[i].a != lamps[i - 1].a || lamps[i].b != lamps[i - 1].b) tallest = 0;
        if (lamps[i].h > tallest) {
            seen++;
            tallest = lamps[i].h;
        }
    }
    free(lamps);
    return seen;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld %d", &x[i], &y[i], &h[i]);
    printf("%d\n", count_seen(n, x, y, h));
    free(x);
    free(y);
    free(h);
    return 0;
}
