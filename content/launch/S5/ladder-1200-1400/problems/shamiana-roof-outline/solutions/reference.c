#include <stdio.h>
#include <stdlib.h>

/* Sweep over the x positions where a roof starts or ends. Roofs that have started wait in a max-heap
   by height; a roof that has ended is thrown away only when it reaches the top (lazy deletion). The
   outline height at x is the top's height, or 0 if no roof is left. Prints the outline. */
typedef struct { long long l, r, h; } Tent;
typedef struct { long long h, r; } Item;

static int cmp_ll(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}
static int cmp_tent(const void *a, const void *b) {
    long long x = ((const Tent *)a)->l, y = ((const Tent *)b)->l;
    return (x > y) - (x < y);
}

static Item *heap;
static int hs;

static void push(Item it) {
    int i = hs++;
    heap[i] = it;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap[p].h >= heap[i].h) break;
        Item t = heap[p]; heap[p] = heap[i]; heap[i] = t;
        i = p;
    }
}

static void pop(void) {
    heap[0] = heap[--hs];
    int i = 0;
    for (;;) {
        int a = 2 * i + 1, b = a + 1, m = i;
        if (a < hs && heap[a].h > heap[m].h) m = a;
        if (b < hs && heap[b].h > heap[m].h) m = b;
        if (m == i) break;
        Item t = heap[m]; heap[m] = heap[i]; heap[i] = t;
        i = m;
    }
}

void roof_outline(Tent *tents, int n) {
    long long *xs = malloc(sizeof(long long) * 2 * n);
    for (int i = 0; i < n; i++) {
        xs[2 * i] = tents[i].l;
        xs[2 * i + 1] = tents[i].r;
    }
    qsort(xs, 2 * n, sizeof(long long), cmp_ll);
    qsort(tents, n, sizeof(Tent), cmp_tent);
    heap = malloc(sizeof(Item) * n);
    hs = 0;
    long long *ox = malloc(sizeof(long long) * 2 * n), *oh = malloc(sizeof(long long) * 2 * n);
    int cnt = 0, k = 0;
    long long prev = 0;
    for (int q = 0; q < 2 * n; q++) {
        if (q > 0 && xs[q] == xs[q - 1]) continue;
        long long x = xs[q];
        while (k < n && tents[k].l <= x) {
            Item it = {tents[k].h, tents[k].r};
            push(it);
            k++;
        }
        while (hs > 0 && heap[0].r <= x) pop();
        long long cur = hs > 0 ? heap[0].h : 0;
        if (cur != prev) {
            ox[cnt] = x;
            oh[cnt] = cur;
            cnt++;
            prev = cur;
        }
    }
    printf("%d\n", cnt);
    for (int i = 0; i < cnt; i++) printf("%lld %lld\n", ox[i], oh[i]);
    free(xs);
    free(heap);
    free(ox);
    free(oh);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Tent *t = malloc(sizeof(Tent) * n);
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &t[i].l, &t[i].r, &t[i].h);
    roof_outline(t, n);
    free(t);
    return 0;
}
