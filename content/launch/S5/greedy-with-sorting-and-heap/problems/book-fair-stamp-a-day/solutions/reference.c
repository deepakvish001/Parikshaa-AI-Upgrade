#include <stdio.h>
#include <stdlib.h>

/* A min-heap of long long last days, written by hand because C has no priority queue. */
static long long *heap;
static int heap_size;

static void heap_push(long long v) {
    int i = heap_size++;
    heap[i] = v;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap[p] <= heap[i]) break;
        long long tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
        i = p;
    }
}

static long long heap_pop(void) {
    long long top = heap[0];
    heap[0] = heap[--heap_size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < heap_size && heap[l] < heap[b]) b = l;
        if (r < heap_size && heap[r] < heap[b]) b = r;
        if (b == i) break;
        long long tmp = heap[b]; heap[b] = heap[i]; heap[i] = tmp;
        i = b;
    }
    return top;
}

typedef struct {
    long long s, e;
} Stall;

static int by_start(const void *a, const void *b) {
    long long x = ((const Stall *)a)->s, y = ((const Stall *)b)->s;
    return (x > y) - (x < y);
}

/* Walk the days in order; each day visit the open stall that closes first. */
int most_stamps(Stall *st, int n) {
    qsort(st, n, sizeof(Stall), by_start);
    heap_size = 0;
    int i = 0, stamps = 0;
    long long day = 0;
    while (i < n || heap_size > 0) {
        if (heap_size == 0 && i < n && day < st[i].s) day = st[i].s;
        while (i < n && st[i].s <= day) heap_push(st[i++].e);
        while (heap_size > 0 && heap[0] < day) heap_pop();
        if (heap_size > 0) {
            heap_pop();
            stamps++;
            day++;
        }
    }
    return stamps;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    heap = malloc(sizeof(long long) * 40005);
    Stall *st = malloc(sizeof(Stall) * 40005);
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int j = 0; j < n; j++) scanf("%lld %lld", &st[j].s, &st[j].e);
        printf("%d\n", most_stamps(st, n));
    }
    free(heap);
    free(st);
    return 0;
}
