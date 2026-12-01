#include <stdio.h>
#include <stdlib.h>

/* A max-heap of long long levels, written by hand because C has no priority queue. */
static long long *heap;
static int heap_size;

static void heap_push(long long v) {
    int i = heap_size++;
    heap[i] = v;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap[p] >= heap[i]) break;
        long long tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
        i = p;
    }
}

static void heap_pop(void) {
    heap[0] = heap[--heap_size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < heap_size && heap[l] > heap[b]) b = l;
        if (r < heap_size && heap[r] > heap[b]) b = r;
        if (b == i) break;
        long long tmp = heap[b]; heap[b] = heap[i]; heap[i] = tmp;
        i = b;
    }
}

/* Push each height; if the highest level is above it, pay the gap and replace that level by it. */
long long cheapest_cost(const long long *a, int n) {
    heap_size = 0;
    long long cost = 0;
    for (int j = 0; j < n; j++) {
        heap_push(a[j]);
        if (heap[0] > a[j]) {
            cost += heap[0] - a[j];
            heap_pop();
            heap_push(a[j]);
        }
    }
    return cost;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    heap = malloc(sizeof(long long) * 100005);
    long long *a = malloc(sizeof(long long) * 100005);
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int j = 0; j < n; j++)
            if (scanf("%lld", &a[j]) != 1) return 0;
        printf("%lld\n", cheapest_cost(a, n));
    }
    free(heap);
    free(a);
    return 0;
}
