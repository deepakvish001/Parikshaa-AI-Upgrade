#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x;
    int starts, i;
} Event;

static int by_place(const void* u, const void* v) {
    const Event* a = u;
    const Event* b = v;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    return a->starts - b->starts;
}

void seen_lengths(int n, const long long* x1, const long long* y1, const long long* x2, const long long* y2, int* seen) {
    Event* events = malloc(2 * n * sizeof(Event));
    int* order = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        events[2 * i] = (Event){x1[i], 1, i};
        events[2 * i + 1] = (Event){x2[i], 0, i};
        seen[i] = 0;
    }
    qsort(events, 2 * n, sizeof(Event), by_place);
    int size = 0;
    long long last = 0;
    for (int k = 0; k < 2 * n; k++) {
        long long x = events[k].x;
        int starts = events[k].starts, i = events[k].i;
        if (size > 0) seen[order[size - 1]] += (int)(x - last);
        last = x;
        long long px = starts ? x1[i] : x2[i], py = starts ? y1[i] : y2[i];
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2, j = order[mid];
            if ((x2[j] - x1[j]) * (py - y1[j]) - (y2[j] - y1[j]) * (px - x1[j]) > 0) lo = mid + 1;
            else hi = mid;
        }
        if (starts) {
            memmove(order + lo + 1, order + lo, (size - lo) * sizeof(int));
            order[lo] = i;
            size++;
        } else {
            memmove(order + lo, order + lo + 1, (size - lo - 1) * sizeof(int));
            size--;
        }
    }
    free(events);
    free(order);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x1 = malloc(n * sizeof(long long));
    long long* y1 = malloc(n * sizeof(long long));
    long long* x2 = malloc(n * sizeof(long long));
    long long* y2 = malloc(n * sizeof(long long));
    int* seen = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld %lld", &x1[i], &y1[i], &x2[i], &y2[i]);
    seen_lengths(n, x1, y1, x2, y2, seen);
    for (int i = 0; i < n; i++) printf("%d ", seen[i]);
    printf("\n");
    return 0;
}
