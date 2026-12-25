#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int half, kind;
    double ratio;
    long long change;
} Event;

static int half_of(long long x, long long y) {
    if (y == 0) return x > 0 ? 0 : 1;
    return y > 0 ? 0 : 1;
}

static double ratio_of(long long x, long long y) {
    if (y == 0) return -1e300;
    return -(double)x / (double)y;
}

static int by_angle(const void* a, const void* b) {
    const Event* p = (const Event*)a;
    const Event* q = (const Event*)b;
    if (p->half != q->half) return p->half - q->half;
    if (p->ratio != q->ratio) return p->ratio < q->ratio ? -1 : 1;
    return p->kind - q->kind;
}
long long best_swing(long long a, long long b, int n, const long long* xs, const long long* ys, const long long* ws) {
    Event* events = (Event*)malloc(2 * n * sizeof(Event));
    int limit_half = half_of(a, b);
    double limit_ratio = ratio_of(a, b);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x = xs[i], y = ys[i], w = ws[i];
        long long u = x * a + y * b, v = y * a - x * b;
        Event enter = {half_of(u, v), 0, ratio_of(u, v), w};
        Event leave = {half_of(x, y), 1, ratio_of(x, y), -w};
        events[2 * i] = enter;
        events[2 * i + 1] = leave;
        if (leave.half < limit_half || (leave.half == limit_half && leave.ratio < limit_ratio)) total += w;
    }
    qsort(events, 2 * n, sizeof(Event), by_angle);
    long long best = total > 0 ? total : 0;
    for (int i = 0; i < 2 * n; i++) {
        total += events[i].change;
        if (i + 1 == 2 * n || events[i + 1].half != events[i].half || events[i + 1].ratio != events[i].ratio || events[i + 1].kind != events[i].kind) {
            if (total > best) best = total;
        }
    }
    free(events);
    return best;
}

int main(void) {
    int n;
    long long a, b;
    if (scanf("%d %lld %lld", &n, &a, &b) != 3) return 0;
    long long* xs = (long long*)malloc(n * sizeof(long long));
    long long* ys = (long long*)malloc(n * sizeof(long long));
    long long* ws = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &xs[i], &ys[i], &ws[i]);
    printf("%lld\n", best_swing(a, b, n, xs, ys, ws));
    free(xs);
    free(ys);
    free(ws);
    return 0;
}
