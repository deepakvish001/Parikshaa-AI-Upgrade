#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    double angle;
    int entering;
    long long change;
} Event;

static double angle_key(long long u, long long v) {
    double part = (double)u / (double)(llabs(u) + llabs(v));
    return (v > 0 || (v == 0 && u < 0)) ? 1 - part : 3 + part;
}

static int by_angle(const void* p, const void* q) {
    const Event* a = (const Event*)p;
    const Event* b = (const Event*)q;
    if (a->angle != b->angle) return a->angle < b->angle ? -1 : 1;
    return a->entering - b->entering;
}

/* points holds x, y, w of each source in turn. Returns the largest total seen. */
long long best_view(const int* points, int n) {
    long long current = 0, best = 0;
    Event* events = (Event*)malloc(2 * n * sizeof(Event));
    for (int i = 0; i < n; i++) {
        int x = points[3 * i], y = points[3 * i + 1], w = points[3 * i + 2];
        if (x > 0 || (x == 0 && y > 0)) current += w;
        events[2 * i] = (Event){angle_key(y, -x), 1, w};
        events[2 * i + 1] = (Event){angle_key(-y, x), 0, -(long long)w};
    }
    qsort(events, 2 * n, sizeof(Event), by_angle);
    int seen = 0;
    for (int i = 0; i < 2 * n; i++) {
        current += events[i].change;
        if (i + 1 == 2 * n || events[i + 1].angle != events[i].angle || events[i + 1].entering != events[i].entering) {
            if (!seen || current > best) best = current;
            seen = 1;
        }
    }
    free(events);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* points = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &points[i]);
    printf("%lld\n", best_view(points, n));
    free(points);
    return 0;
}
