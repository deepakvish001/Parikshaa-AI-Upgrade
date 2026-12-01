#include <stdio.h>
#include <stdlib.h>

/* A heap of (value, index) pairs. sign = 1 makes a min-heap, sign = -1 a max-heap. */
typedef struct {
    long long *v;
    int *id;
    int size, sign;
} Heap;

static int before(Heap *h, int a, int b) {
    long long x = h->v[a], y = h->v[b];
    int c = x != y ? (x < y ? -1 : 1) : (h->id[a] < h->id[b] ? -1 : (h->id[a] > h->id[b]));
    return c * h->sign < 0;
}

static void hswap(Heap *h, int a, int b) {
    long long t1 = h->v[a]; h->v[a] = h->v[b]; h->v[b] = t1;
    int t2 = h->id[a]; h->id[a] = h->id[b]; h->id[b] = t2;
}

static void hpush(Heap *h, long long v, int id) {
    int i = h->size++;
    h->v[i] = v;
    h->id[i] = id;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (!before(h, i, p)) break;
        hswap(h, i, p);
        i = p;
    }
}

static void hpop(Heap *h) {
    h->size--;
    h->v[0] = h->v[h->size];
    h->id[0] = h->id[h->size];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < h->size && before(h, l, b)) b = l;
        if (r < h->size && before(h, r, b)) b = r;
        if (b == i) break;
        hswap(h, i, b);
        i = b;
    }
}

static int pair_less(long long x, int i, long long y, int j) {
    return x != y ? x < y : i < j;
}

/* Two heaps with lazy deletion by index; writes n - k + 1 lower medians into out. */
void window_medians(const long long *a, int n, int k, long long *out) {
    Heap lo = {malloc(sizeof(long long) * (n + 1)), malloc(sizeof(int) * (n + 1)), 0, -1};
    Heap hi = {malloc(sizeof(long long) * (n + 1)), malloc(sizeof(int) * (n + 1)), 0, 1};
    int lo_size = 0, hi_size = 0, start = 0, cnt = 0;
    for (int i = 0; i < n; i++) {
        while (lo.size > 0 && lo.id[0] < start) hpop(&lo);
        if (lo_size > 0 && pair_less(a[i], i, lo.v[0], lo.id[0])) {
            hpush(&lo, a[i], i);
            lo_size++;
        } else {
            hpush(&hi, a[i], i);
            hi_size++;
        }
        if (i >= k) {
            int j = i - k;
            while (lo.size > 0 && lo.id[0] < start) hpop(&lo);
            if (lo_size > 0 && !pair_less(lo.v[0], lo.id[0], a[j], j)) lo_size--;
            else hi_size--;
            start = j + 1;
        }
        while (lo_size > hi_size + 1) {
            while (lo.id[0] < start) hpop(&lo);
            hpush(&hi, lo.v[0], lo.id[0]);
            hpop(&lo);
            lo_size--;
            hi_size++;
        }
        while (lo_size < hi_size) {
            while (hi.id[0] < start) hpop(&hi);
            hpush(&lo, hi.v[0], hi.id[0]);
            hpop(&hi);
            hi_size--;
            lo_size++;
        }
        if (i >= k - 1) {
            while (lo.id[0] < start) hpop(&lo);
            out[cnt++] = lo.v[0];
        }
    }
    free(lo.v); free(lo.id); free(hi.v); free(hi.id);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long *a = malloc(sizeof(long long) * 100005);
    long long *out = malloc(sizeof(long long) * 100005);
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        window_medians(a, n, k, out);
        for (int q = 0; q <= n - k; q++) printf(q ? " %lld" : "%lld", out[q]);
        printf("\n");
    }
    return 0;
}
