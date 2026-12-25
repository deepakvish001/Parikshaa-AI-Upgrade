#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key, weight;
} Bend;

/* a min-heap of bend points */
typedef struct {
    Bend* v;
    int n, room;
} Heap;

static void heap_push(Heap* h, long long key, long long weight) {
    if (h->n == h->room) {
        h->room = 2 * h->room + 16;
        h->v = (Bend*)realloc(h->v, h->room * sizeof(Bend));
    }
    int i = h->n++;
    while (i > 0 && h->v[(i - 1) / 2].key > key) {
        h->v[i] = h->v[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->v[i].key = key;
    h->v[i].weight = weight;
}

static Bend heap_pop(Heap* h) {
    Bend top = h->v[0], x = h->v[--h->n];
    int i = 0;
    while (2 * i + 1 < h->n) {
        int j = 2 * i + 1;
        if (j + 1 < h->n && h->v[j + 1].key < h->v[j].key) j++;
        if (h->v[j].key >= x.key) break;
        h->v[i] = h->v[j];
        i = j;
    }
    h->v[i] = x;
    return top;
}

/* heap[s] keeps (signed point - shift[s], weight); the sign makes the inner bend the smallest */
static Heap heap[2];
static long long shift[2];

/* Put weight w at c, then hand the innermost weight w to the other heap (at a tie, the new one). */
static long long lift(int side, long long c, long long w) {
    long long both = shift[0] + shift[1], paid = 0, got = 0;
    c -= shift[side];
    while (got < w && heap[side].n > 0 && heap[side].v[0].key < c) {
        Bend top = heap_pop(&heap[side]);
        long long take = top.weight < w - got ? top.weight : w - got;
        got += take;
        paid += take * (c - top.key);
        heap_push(&heap[1 - side], -top.key - both, take);
        if (top.weight > take) heap_push(&heap[side], top.key, top.weight - take);
    }
    if (got > 0) heap_push(&heap[side], c, got);
    if (got < w) heap_push(&heap[1 - side], -c - both, w - got);
    return paid;
}

/* low[i] and high[i] belong to hives i + 1 and i + 2. Returns the least cost or -1. */
long long frame_moves(int n, const int* now, const int* low, const int* high) {
    long long total = 0, first = 0, last = 1000000000000000000LL; /* possible frames in this hive */
    int up = 0; /* the heap that now holds the bends of the rising part */
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            long long from = low[i - 1] - last;
            last = high[i - 1] - first;
            first = from > 0 ? from : 0;
            if (first > last) return -1;
            up = 1 - up;
            shift[up] += high[i - 1];
            shift[1 - up] -= low[i - 1];
        }
        total += lift(up, 0, 4LL * n);
        total += lift(up, now[i], 1);
        total += lift(1 - up, -now[i], 1);
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* now = (int*)malloc(n * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &now[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &low[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &high[i]);
    printf("%lld\n", frame_moves(n, now, low, high));
    free(now);
    free(low);
    free(high);
    return 0;
}
