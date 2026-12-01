#include <stdio.h>
#include <stdlib.h>

/* A min-heap of long long climbs that use a rope, written by hand because C has no priority queue. */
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

/* Every climb takes a rope for now; when climbs outnumber ropes, pay the smallest roped one. */
int farthest_camp(const long long *h, int n, int ropes, long long energy) {
    heap_size = 0;
    for (int i = 0; i + 1 < n; i++) {
        long long d = h[i + 1] - h[i];
        if (d <= 0) continue;
        heap_push(d);
        if (heap_size > ropes) {
            energy -= heap_pop();
            if (energy < 0) return i;
        }
    }
    return n - 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    heap = malloc(sizeof(long long) * 100005);
    long long *h = malloc(sizeof(long long) * 100005);
    while (t--) {
        int n, k;
        long long e;
        scanf("%d %d %lld", &n, &k, &e);
        for (int j = 0; j < n; j++) scanf("%lld", &h[j]);
        printf("%d\n", farthest_camp(h, n, k, e));
    }
    free(heap);
    free(h);
    return 0;
}
