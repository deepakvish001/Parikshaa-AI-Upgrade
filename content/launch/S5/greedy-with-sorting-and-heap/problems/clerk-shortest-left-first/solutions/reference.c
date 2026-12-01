#include <stdio.h>
#include <stdlib.h>

/* A min-heap of long long minutes of work left, written by hand because C has no priority queue. */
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
    long long arrive, need;
} Request;

static int by_arrival(const void *a, const void *b) {
    long long x = ((const Request *)a)->arrive, y = ((const Request *)b)->arrive;
    return (x > y) - (x < y);
}

/* Always work on the waiting request with the least work left; pause it when a new one arrives. */
long long smallest_total(Request *q, int n) {
    qsort(q, n, sizeof(Request), by_arrival);
    heap_size = 0;
    int i = 0;
    long long time = 0, total = 0;
    while (i < n || heap_size > 0) {
        if (heap_size == 0 && time < q[i].arrive) time = q[i].arrive;
        while (i < n && q[i].arrive <= time) heap_push(q[i++].need);
        long long rem = heap_pop();
        if (i == n || time + rem <= q[i].arrive) {
            time += rem;
            total += time;
        } else {
            rem -= q[i].arrive - time;
            time = q[i].arrive;
            heap_push(rem);
        }
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    heap = malloc(sizeof(long long) * 40005);
    Request *q = malloc(sizeof(Request) * 40005);
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int j = 0; j < n; j++) scanf("%lld %lld", &q[j].arrive, &q[j].need);
        printf("%lld\n", smallest_total(q, n));
    }
    free(heap);
    free(q);
    return 0;
}
