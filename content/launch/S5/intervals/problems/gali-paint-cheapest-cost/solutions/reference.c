#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int l, r, c;
} Offer;

static int by_start(const void* a, const void* b) {
    const Offer* x = (const Offer*)a;
    const Offer* y = (const Offer*)b;
    return (x->l > y->l) - (x->l < y->l);
}

/* A small binary min-heap of (c, r), ordered by c then r. */
static int hc[30005], hr[30005], hn;

static int less_at(int a, int b) { return hc[a] < hc[b] || (hc[a] == hc[b] && hr[a] < hr[b]); }

static void swap_at(int a, int b) {
    int t = hc[a]; hc[a] = hc[b]; hc[b] = t;
    t = hr[a]; hr[a] = hr[b]; hr[b] = t;
}

static void heap_push(int c, int r) {
    int i = hn++;
    hc[i] = c;
    hr[i] = r;
    while (i > 0 && less_at(i, (i - 1) / 2)) {
        swap_at(i, (i - 1) / 2);
        i = (i - 1) / 2;
    }
}

static void heap_pop(void) {
    hn--;
    hc[0] = hc[hn];
    hr[0] = hr[hn];
    int i = 0;
    for (;;) {
        int s = i, a = 2 * i + 1, b = 2 * i + 2;
        if (a < hn && less_at(a, s)) s = a;
        if (b < hn && less_at(b, s)) s = b;
        if (s == i) break;
        swap_at(i, s);
        i = s;
    }
}

/* Cheapest cost to paint [0, length), or -1 if some metre has no offer. Offers are sorted here. */
long long cheapest_paint(int length, Offer* offers, int n) {
    qsort(offers, n, sizeof(Offer), by_start);
    hn = 0;
    int i = 0, x = 0;
    long long total = 0;
    while (x < length) {
        while (i < n && offers[i].l <= x) {
            heap_push(offers[i].c, offers[i].r);
            i++;
        }
        while (hn > 0 && hr[0] <= x) heap_pop(); /* ended at or before x */
        if (hn == 0) return -1;                  /* nobody can paint metre x */
        int nxt = hr[0] < length ? hr[0] : length;
        if (i < n && offers[i].l < nxt) nxt = offers[i].l;
        total += (long long)hc[0] * (nxt - x);
        x = nxt;
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    Offer* offers = (Offer*)malloc(sizeof(Offer) * 30001);
    while (t--) {
        int length, n;
        scanf("%d %d", &length, &n);
        for (int i = 0; i < n; i++) scanf("%d %d %d", &offers[i].l, &offers[i].r, &offers[i].c);
        printf("%lld\n", cheapest_paint(length, offers, n));
    }
    free(offers);
    return 0;
}
