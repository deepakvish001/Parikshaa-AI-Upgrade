#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long top, bottom; /* the place is top / bottom, bottom > 0 */
    int swaps;
} Meet;

static int by_place(const void* p, const void* q) {
    const Meet* a = (const Meet*)p;
    const Meet* b = (const Meet*)q;
    long long l = a->top * b->bottom, r = b->top * a->bottom;
    return (l > r) - (l < r);
}

/* Corner i is at (x[i], y[i]). Returns the number of pieces. */
int count_pieces(int n, const long long* x, const long long* y) {
    int first = 0, size = 0;
    while (y[first] == 0) first++;
    Meet* found = (Meet*)malloc(n * sizeof(Meet));
    int last = first, on_line = 0;
    long long run = 0;
    for (int step = 1; step <= n; step++) {
        int i = (first + step) % n;
        if (y[i] == 0) {
            run = on_line && run < x[i] ? run : x[i];
            on_line = 1;
            continue;
        }
        int swaps = (y[i] > 0) != (y[last] > 0);
        if (on_line) {
            found[size].top = run;
            found[size].bottom = 1;
            found[size].swaps = swaps;
            size++;
            on_line = 0;
        } else if (swaps) {
            long long top = x[last] * y[i] - y[last] * x[i], bottom = y[i] - y[last];
            if (bottom < 0) {
                top = -top;
                bottom = -bottom;
            }
            found[size].top = top;
            found[size].bottom = bottom;
            found[size].swaps = 1;
            size++;
        }
        last = i;
    }
    qsort(found, size, sizeof(Meet), by_place);
    int pieces = 1, inside = 0;
    for (int k = 0; k < size; k++) {
        if (inside) pieces++;
        if (found[k].swaps) inside = !inside;
    }
    free(found);
    return pieces;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%d\n", count_pieces(n, x, y));
    free(x);
    free(y);
    return 0;
}
