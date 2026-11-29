#include <stdio.h>
#include <stdlib.h>

/* C has no sorted set. price[id] is each item's price now (0 = not on the board). lo and hi
   are binary heaps of (price, id): lo puts the smallest price first, hi the largest, and both
   put the smaller id first on a tie. A new price is only pushed; a stale pair is thrown away
   when it reaches the top and price[id] no longer matches it. */
#define MAXQ 50000
#define MAXID 100000
typedef struct { int p, id; } Pair;
static int price[MAXID + 1];
static Pair lo[MAXQ], hi[MAXQ];
static int nlo, nhi;

static int lo_before(Pair a, Pair b) { return a.p < b.p || (a.p == b.p && a.id < b.id); }
static int hi_before(Pair a, Pair b) { return a.p > b.p || (a.p == b.p && a.id < b.id); }

static void push(Pair *h, int *n, Pair x, int (*before)(Pair, Pair)) {
    int i = (*n)++;
    h[i] = x;
    while (i > 0 && before(h[i], h[(i - 1) / 2])) {
        Pair t = h[i]; h[i] = h[(i - 1) / 2]; h[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static void pop(Pair *h, int *n, int (*before)(Pair, Pair)) {
    h[0] = h[--(*n)];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, best = i;
        if (l < *n && before(h[l], h[best])) best = l;
        if (r < *n && before(h[r], h[best])) best = r;
        if (best == i) break;
        Pair t = h[i]; h[i] = h[best]; h[best] = t;
        i = best;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char op[16];
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    int items = 0;
    for (int k = 0; k < q; k++) {
        if (scanf("%15s", op) != 1) return 0;
        if (op[0] == 's') {
            int i, p;
            if (scanf("%d %d", &i, &p) != 2) return 0;
            if (price[i] == 0) items++;
            price[i] = p;
            Pair x = {p, i};
            push(lo, &nlo, x, lo_before);
            push(hi, &nhi, x, hi_before);
        } else if (items == 0) {
            len += sprintf(out + len, "NONE\n");
        } else if (op[0] == 'c') {
            while (price[lo[0].id] != lo[0].p) pop(lo, &nlo, lo_before);
            len += sprintf(out + len, "%d\n", lo[0].id);
        } else {
            while (price[hi[0].id] != hi[0].p) pop(hi, &nhi, hi_before);
            len += sprintf(out + len, "%d\n", hi[0].id);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
