#include <stdio.h>
#include <stdlib.h>

/* A min-heap of long long runs, written by hand because C has no priority queue. */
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
    long long r, f;
} Player;

static int by_fit_desc(const void *a, const void *b) {
    long long x = ((const Player *)a)->f, y = ((const Player *)b)->f;
    return (x < y) - (x > y);
}

/* Each player in turn is the least fit member; keep the k largest runs of the fitter players. */
long long strongest_squad(Player *p, int n, int k) {
    qsort(p, n, sizeof(Player), by_fit_desc);
    heap_size = 0;
    long long total = 0, best = 0;
    for (int i = 0; i < n; i++) {
        heap_push(p[i].r);
        total += p[i].r;
        if (heap_size > k) total -= heap_pop();
        if (total * p[i].f > best) best = total * p[i].f;
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    heap = malloc(sizeof(long long) * 100005);
    Player *p = malloc(sizeof(Player) * 100005);
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &p[i].r, &p[i].f);
        printf("%lld\n", strongest_squad(p, n, k));
    }
    return 0;
}
