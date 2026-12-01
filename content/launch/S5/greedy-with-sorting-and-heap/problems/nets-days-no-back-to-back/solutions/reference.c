#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

#define NONE (LLONG_MIN / 4) /* "this choice does not exist" */

/* A max-heap of (value, day) pairs, written by hand because C has no priority queue. */
typedef struct {
    long long v;
    int i;
} Entry;

static Entry *heap;
static int heap_size;

static int above(Entry x, Entry y) { return x.v > y.v || (x.v == y.v && x.i < y.i); }

static void heap_push(Entry e) {
    int i = heap_size++;
    heap[i] = e;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (!above(heap[i], heap[p])) break;
        Entry tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
        i = p;
    }
}

static Entry heap_pop(void) {
    Entry top = heap[0];
    heap[0] = heap[--heap_size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < heap_size && above(heap[l], heap[b])) b = l;
        if (r < heap_size && above(heap[r], heap[b])) b = r;
        if (b == i) break;
        Entry tmp = heap[b]; heap[b] = heap[i]; heap[i] = tmp;
        i = b;
    }
    return top;
}

static long long *val;
static int *lft, *rgt;
static char *alive;

/* Regret greedy: take the best day, join it with its neighbours into a day worth
   left + right - itself, so that taking the joined day later undoes the first choice. */
long long best_points(const long long *a, int n, int k) {
    heap_size = 0;
    for (int i = 0; i < n; i++) {
        val[i] = a[i];
        lft[i] = i - 1;
        rgt[i] = i + 1;
        alive[i] = 1;
        Entry e = {a[i], i};
        heap_push(e);
    }
    long long total = 0;
    for (int step = 0; step < k; step++) {
        while (!alive[heap[0].i] || heap[0].v != val[heap[0].i]) heap_pop();
        int i = heap_pop().i;
        total += val[i];
        int l = lft[i], r = rgt[i];
        long long lv = l >= 0 ? val[l] : NONE;
        long long rv = r < n ? val[r] : NONE;
        long long newval = (lv > NONE && rv > NONE) ? lv + rv - val[i] : NONE;
        val[i] = newval;
        if (l >= 0) {
            alive[l] = 0;
            lft[i] = lft[l];
            if (lft[i] >= 0) rgt[lft[i]] = i;
        }
        if (r < n) {
            alive[r] = 0;
            rgt[i] = rgt[r];
            if (rgt[i] < n) lft[rgt[i]] = i;
        }
        if (newval > NONE) {
            Entry e = {newval, i};
            heap_push(e);
        } else {
            alive[i] = 0;
            if (lft[i] >= 0) rgt[lft[i]] = rgt[i];
            if (rgt[i] < n) lft[rgt[i]] = lft[i];
        }
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int cap = 100005;
    heap = malloc(sizeof(Entry) * 2 * cap);
    val = malloc(sizeof(long long) * cap);
    lft = malloc(sizeof(int) * cap);
    rgt = malloc(sizeof(int) * cap);
    alive = malloc(cap);
    long long *a = malloc(sizeof(long long) * cap);
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) return 0;
        for (int j = 0; j < n; j++)
            if (scanf("%lld", &a[j]) != 1) return 0;
        printf("%lld\n", best_points(a, n, k));
    }
    return 0;
}
