#include <stdio.h>
#include <stdlib.h>

/* A min-heap of entries (difference, left, right), ordered by difference, then by left. */
typedef struct {
    long long d;
    int l, r;
} Entry;

static Entry *heap;
static int hsize = 0;

static int before(Entry *x, Entry *y) { return x->d != y->d ? x->d < y->d : x->l < y->l; }

static void push(Entry e) {
    int i = hsize++;
    heap[i] = e;
    while (i > 0 && before(&heap[i], &heap[(i - 1) / 2])) {
        Entry t = heap[i];
        heap[i] = heap[(i - 1) / 2];
        heap[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static Entry pop(void) {
    Entry top = heap[0];
    heap[0] = heap[--hsize];
    int i = 0;
    for (;;) {
        int a = 2 * i + 1, b = a + 1, m = i;
        if (a < hsize && before(&heap[a], &heap[m])) m = a;
        if (b < hsize && before(&heap[b], &heap[m])) m = b;
        if (m == i) break;
        Entry t = heap[i];
        heap[i] = heap[m];
        heap[m] = t;
        i = m;
    }
    return top;
}

static long long absdiff(long long x, long long y) { return x > y ? x - y : y - x; }

/* The row is a doubly linked list (prv / nxt). A heap entry is stale once one of its two students
   has left; it is skipped when popped. Writes the pairs into out_l / out_r; returns their count. */
int partner_pairs(int n, long long *h, int *out_l, int *out_r) {
    int *prv = malloc(n * sizeof(int)), *nxt = malloc(n * sizeof(int));
    char *alive = malloc(n);
    heap = malloc((2 * n + 1) * sizeof(Entry));
    for (int i = 0; i < n; i++) {
        prv[i] = i - 1;
        nxt[i] = i + 1 < n ? i + 1 : -1;
        alive[i] = 1;
    }
    for (int i = 0; i + 1 < n; i++) push((Entry){absdiff(h[i + 1], h[i]), i, i + 1});
    int left_in_row = n, cnt = 0;
    while (left_in_row >= 2) {
        Entry e = pop();
        int l = e.l, r = e.r;
        if (!(alive[l] && alive[r])) continue;
        out_l[cnt] = l + 1;
        out_r[cnt] = r + 1;
        cnt++;
        alive[l] = alive[r] = 0;
        left_in_row -= 2;
        int p = prv[l], q = nxt[r];
        if (p != -1) nxt[p] = q;
        if (q != -1) prv[q] = p;
        if (p != -1 && q != -1) push((Entry){absdiff(h[q], h[p]), p, q});
    }
    free(prv); free(nxt); free(alive); free(heap);
    return cnt;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *h = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    int *a = malloc(n * sizeof(int)), *b = malloc(n * sizeof(int));
    int cnt = partner_pairs(n, h, a, b);
    for (int i = 0; i < cnt; i++) printf("%d %d\n", a[i], b[i]);
    return 0;
}
