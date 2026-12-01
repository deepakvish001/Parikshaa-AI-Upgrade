#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long a, c;
} Halwai;

static int byArrive(const void *x, const void *y) {
    long long p = ((const Halwai *)x)->a, q = ((const Halwai *)y)->a;
    return (p > q) - (p < q);
}

/* A small max-heap of long long values. */
static long long *h;
static int hs;

static void push(long long v) {
    int i = hs++;
    h[i] = v;
    while (i > 0 && h[(i - 1) / 2] < h[i]) {
        long long tmp = h[i];
        h[i] = h[(i - 1) / 2];
        h[(i - 1) / 2] = tmp;
        i = (i - 1) / 2;
    }
}

static long long pop(void) {
    long long top = h[0];
    h[0] = h[--hs];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < hs && h[l] > h[b]) b = l;
        if (r < hs && h[r] > h[b]) b = r;
        if (b == i) break;
        long long tmp = h[i];
        h[i] = h[b];
        h[b] = tmp;
        i = b;
    }
    return top;
}

/* Sort by arrival day. When halwai i is the last to arrive, the best team is halwai i plus the
   cheapest earlier ones: keep the k smallest fees seen so far in a max-heap, and their sum. */
long long least_cost(Halwai *w, int n, int k, long long rent) {
    qsort(w, n, sizeof(Halwai), byArrive);
    h = malloc(sizeof(long long) * (n + 1));
    hs = 0;
    long long total = 0, best = -1;
    for (int i = 0; i < n; i++) {
        push(w[i].c);
        total += w[i].c;
        if (hs > k) total -= pop();
        if (hs == k) {
            long long cost = rent * w[i].a + total;
            if (best < 0 || cost < best) best = cost;
        }
    }
    free(h);
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        long long rent;
        scanf("%d %d %lld", &n, &k, &rent);
        Halwai *w = malloc(sizeof(Halwai) * n);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &w[i].a, &w[i].c);
        printf("%lld\n", least_cost(w, n, k, rent));
        free(w);
    }
    return 0;
}
