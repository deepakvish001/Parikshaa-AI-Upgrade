#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int point;
    long long delta;
} Event;

static int by_point(const void* p, const void* q) {
    int u = ((const Event*)p)->point, v = ((const Event*)q)->point;
    return (u > v) - (u < v);
}

/* strokes holds start, end, colour for each stroke. Writes left, right, sum
   for each piece into out and returns the number of pieces. */
int paint_pieces(const int* strokes, int n, long long* out) {
    Event* ev = (Event*)malloc(2 * n * sizeof(Event));
    for (int i = 0; i < n; i++) {
        ev[2 * i].point = strokes[3 * i];
        ev[2 * i].delta = strokes[3 * i + 2];
        ev[2 * i + 1].point = strokes[3 * i + 1];
        ev[2 * i + 1].delta = -(long long)strokes[3 * i + 2];
    }
    qsort(ev, 2 * n, sizeof(Event), by_point);
    int k = 0, i = 0, last = 0;
    long long total = 0;
    while (i < 2 * n) {
        int point = ev[i].point;
        if (total > 0) {
            out[3 * k] = last;
            out[3 * k + 1] = point;
            out[3 * k + 2] = total;
            k++;
        }
        while (i < 2 * n && ev[i].point == point) total += ev[i++].delta;
        last = point;
    }
    free(ev);
    return k;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* strokes = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &strokes[i]);
    long long* out = (long long*)malloc(6 * n * sizeof(long long));
    int k = paint_pieces(strokes, n, out);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%lld %lld %lld\n", out[3 * i], out[3 * i + 1], out[3 * i + 2]);
    free(strokes);
    free(out);
    return 0;
}
