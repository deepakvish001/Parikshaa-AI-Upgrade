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

/* Put weight w at c, then hand the outermost weight w to the other heap. */
static long long lift(Heap* src, Heap* dst, long long c, long long w, long long off) {
    c -= off;
    heap_push(src, c, w);
    long long paid = 0;
    while (w > 0) {
        Bend top = heap_pop(src);
        long long take = top.weight < w ? top.weight : w;
        w -= take;
        paid += take * (c - top.key);
        heap_push(dst, -top.key - 2 * off, take);
        if (top.weight > take) heap_push(src, top.key, top.weight - take);
    }
    return paid;
}

/* post[i] is the post of day i + 1, for i = 0..n-1. Returns the least total cost. */
long long porter_cost(int n, int step, const int* post) {
    /* left holds (-point - off, weight), right holds (point - off, weight) */
    Heap left = {NULL, 0, 0}, right = {NULL, 0, 0};
    heap_push(&left, 0, 1000000000);
    heap_push(&right, 0, 1000000000);
    long long off = 0, total = 0; /* total is 2 * step times the cost */
    for (int day = 1; day <= n; day++) {
        off += step;
        long long a = post[day - 1], wide = 2 * step;
        long long lo = a - ((a - day % 2 * step) % wide + wide) % wide, hi = lo + wide;
        total += lift(&left, &right, -lo, hi - a, off);
        total += lift(&right, &left, lo, hi - a, off);
        total += lift(&left, &right, -hi, a - lo, off);
        total += lift(&right, &left, hi, a - lo, off);
    }
    free(left.v);
    free(right.v);
    return total / (2 * step);
}

int main(void) {
    int n, step;
    if (scanf("%d %d", &n, &step) != 2) return 0;
    int* post = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &post[i]);
    printf("%lld\n", porter_cost(n, step, post));
    free(post);
    return 0;
}
