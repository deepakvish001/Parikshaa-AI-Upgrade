#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long half, dx, dy, far, id; } P;

static int before(const void* p, const void* q) {
    const P* a = (const P*)p;
    const P* b = (const P*)q;
    if (a->half != b->half) return a->half < b->half ? -1 : 1;
    long long cross = a->dx * b->dy - a->dy * b->dx;
    if (cross != 0) return cross < 0 ? -1 : 1;
    if (a->far != b->far) return a->far < b->far ? -1 : 1;
    return a->id < b->id ? -1 : 1;
}

void sweep_order(int n, long long ox, long long oy, long long sx, long long sy, const long long* x, const long long* y, int* out) {
    P* v = (P*)malloc(n * sizeof(P));
    for (int i = 0; i < n; i++) {
        long long dx = x[i] - ox, dy = y[i] - oy;
        long long turn = dx * sy - dy * sx;
        v[i].half = (turn > 0 || (turn == 0 && sx * dx + sy * dy > 0)) ? 0 : 1;
        v[i].dx = dx;
        v[i].dy = dy;
        v[i].far = dx * dx + dy * dy;
        v[i].id = i + 1;
    }
    qsort(v, n, sizeof(P), before);
    for (int i = 0; i < n; i++) out[i] = (int)v[i].id;
    free(v);
}

int main(void) {
    int n;
    long long ox, oy, sx, sy;
    if (scanf("%d %lld %lld %lld %lld", &n, &ox, &oy, &sx, &sy) != 5) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    sweep_order(n, ox, oy, sx, sy, x, y, out);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    free(x);
    free(y);
    free(out);
    return 0;
}
