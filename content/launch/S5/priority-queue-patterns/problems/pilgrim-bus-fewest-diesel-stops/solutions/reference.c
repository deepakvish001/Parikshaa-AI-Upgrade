#include <stdio.h>
#include <stdlib.h>

/* A max-heap of long long values, written by hand because C has no priority queue. */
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

static long long heap_pop(void) {
    long long top = heap[0];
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
    return top;
}

/* reach = the farthest km the bus can get to with the diesel taken so far.
   Pumps already passed wait in the max-heap; take the biggest one whenever the bus falls short. */
int fewest_stops(long long dist, long long fuel, const long long *xs, const long long *gs, int n) {
    long long reach = fuel;
    int stops = 0, i = 0;
    heap_size = 0;
    while (reach < dist) {
        while (i < n && xs[i] <= reach) {
            heap_push(gs[i]);
            i++;
        }
        if (heap_size == 0) return -1;
        reach += heap_pop();
        stops++;
    }
    return stops;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    heap = malloc(sizeof(long long) * 100005);
    long long *xs = malloc(sizeof(long long) * 100005);
    long long *gs = malloc(sizeof(long long) * 100005);
    while (t--) {
        int n;
        long long dist, fuel;
        scanf("%d %lld %lld", &n, &dist, &fuel);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &gs[i]);
        printf("%d\n", fewest_stops(dist, fuel, xs, gs, n));
    }
    free(heap);
    free(xs);
    free(gs);
    return 0;
}
