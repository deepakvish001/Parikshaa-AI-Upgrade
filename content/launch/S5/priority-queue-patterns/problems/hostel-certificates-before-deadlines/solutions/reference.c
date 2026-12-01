#include <stdio.h>
#include <stdlib.h>

/* A max-heap of long long lengths, written by hand because C has no priority queue. */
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

typedef struct {
    long long d, e;
} Course;

static int by_due(const void *a, const void *b) {
    long long x = ((const Course *)a)->e, y = ((const Course *)b)->e;
    return (x > y) - (x < y);
}

/* Take the courses in order of deadline; if the plan runs past a deadline, drop the longest one.
   Writes the most courses and the fewest total days for that many. */
void best_plan(Course *c, int n, int *count, long long *days) {
    qsort(c, n, sizeof(Course), by_due);
    heap_size = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        heap_push(c[i].d);
        total += c[i].d;
        if (total > c[i].e) total -= heap_pop();
    }
    *count = heap_size;
    *days = total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    heap = malloc(sizeof(long long) * 100005);
    Course *c = malloc(sizeof(Course) * 100005);
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &c[i].d, &c[i].e);
        int count;
        long long days;
        best_plan(c, n, &count, &days);
        printf("%d %lld\n", count, days);
    }
    return 0;
}
