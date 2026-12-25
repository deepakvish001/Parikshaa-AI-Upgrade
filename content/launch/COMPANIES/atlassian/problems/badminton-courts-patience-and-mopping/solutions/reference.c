#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long t; int id; } Slot;

static int earlier(Slot x, Slot y) { return x.t < y.t || (x.t == y.t && x.id < y.id); }

static void heap_push(Slot* h, int* len, Slot v) {
    int i = (*len)++;
    while (i > 0 && earlier(v, h[(i - 1) / 2])) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = v;
}

static Slot heap_pop(Slot* h, int* len) {
    Slot top = h[0], last = h[--(*len)];
    int i = 0;
    while (2 * i + 1 < *len) {
        int child = 2 * i + 1;
        if (child + 1 < *len && earlier(h[child + 1], h[child])) child++;
        if (!earlier(h[child], last)) break;
        h[i] = h[child];
        i = child;
    }
    if (*len > 0) h[i] = last;
    return top;
}

/* Writes the court of each group into result (0 = goes home). */
void assign_courts(int n, int k, long long c, const long long* a, const long long* d, const long long* p, int* result) {
    Slot* ready = (Slot*)malloc((k + 1) * sizeof(Slot));
    Slot* busy = (Slot*)malloc((k + 1) * sizeof(Slot));
    int ready_len = 0, busy_len = 0;
    for (int j = 1; j <= k; j++) heap_push(ready, &ready_len, (Slot){0, j});
    for (int i = 0; i < n; i++) {
        while (busy_len > 0 && busy[0].t <= a[i]) {
            Slot s = heap_pop(busy, &busy_len);
            heap_push(ready, &ready_len, (Slot){0, s.id});
        }
        int court = 0;
        long long start = a[i];
        if (ready_len > 0) {
            court = heap_pop(ready, &ready_len).id;
        } else if (busy[0].t - a[i] <= p[i]) {
            Slot s = heap_pop(busy, &busy_len);
            start = s.t;
            court = s.id;
        }
        if (court) heap_push(busy, &busy_len, (Slot){start + d[i] + c, court});
        result[i] = court;
    }
    free(ready);
    free(busy);
}

int main(void) {
    int n, k;
    long long c;
    if (scanf("%d %d %lld", &n, &k, &c) != 3) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    long long* p = (long long*)malloc(n * sizeof(long long));
    int* result = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &a[i], &d[i], &p[i]);
    assign_courts(n, k, c, a, d, p, result);
    for (int i = 0; i < n; i++) printf("%d%c", result[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
