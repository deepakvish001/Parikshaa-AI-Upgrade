#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int p, x, s; } Entry;
typedef struct { Entry* v; int n, cap; } Heap;

static int less(Entry u, Entry w) { return u.p != w.p ? u.p < w.p : u.x < w.x; }

static void heap_push(Heap* h, Entry e) {
    if (h->n == h->cap) {
        h->cap = h->cap ? h->cap * 2 : 4;
        h->v = (Entry*)realloc(h->v, h->cap * sizeof(Entry));
    }
    int i = h->n++;
    while (i > 0 && less(e, h->v[(i - 1) / 2])) {
        h->v[i] = h->v[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->v[i] = e;
}

static void heap_pop(Heap* h) {
    Entry e = h->v[--h->n];
    int i = 0;
    while (2 * i + 1 < h->n) {
        int c = 2 * i + 1;
        if (c + 1 < h->n && less(h->v[c + 1], h->v[c])) c++;
        if (!less(h->v[c], e)) break;
        h->v[i] = h->v[c];
        i = c;
    }
    if (h->n) h->v[i] = e;
}

static Heap own[100001], common;
static int seller[100001], price[100001];
static char sold[100001], paused[100001];

static void offer(int s) {
    Heap* h = &own[s];
    while (h->n && (sold[h->v[0].x] || price[h->v[0].x] != h->v[0].p)) heap_pop(h);
    if (h->n && !paused[s]) heap_push(&common, h->v[0]);
}

/* Writes, for each BUY in order, the listing (or -1) into id and its price into cost. Returns how many. */
int run_store(int q, char kind[][8], const int* a, const int* b, int* id, int* cost) {
    int added = 0, out = 0;
    for (int i = 0; i < q; i++) {
        if (strcmp(kind[i], "ADD") == 0) {
            int x = ++added;
            seller[x] = a[i];
            price[x] = b[i];
            Entry e = {b[i], x, a[i]};
            heap_push(&own[a[i]], e);
            offer(a[i]);
        } else if (strcmp(kind[i], "PRICE") == 0) {
            int x = a[i];
            if (!sold[x]) {
                price[x] = b[i];
                Entry e = {b[i], x, seller[x]};
                heap_push(&own[seller[x]], e);
                offer(seller[x]);
            }
        } else if (strcmp(kind[i], "PAUSE") == 0) {
            paused[a[i]] = 1;
        } else if (strcmp(kind[i], "RESUME") == 0) {
            paused[a[i]] = 0;
            offer(a[i]);
        } else {
            id[out] = -1;
            cost[out] = 0;
            while (common.n) {
                Entry t = common.v[0];
                heap_pop(&common);
                Heap* h = &own[t.s];
                if (!sold[t.x] && price[t.x] == t.p && !paused[t.s] && h->n && h->v[0].x == t.x && h->v[0].p == t.p) {
                    sold[t.x] = 1;
                    id[out] = t.x;
                    cost[out] = t.p;
                    offer(t.s);
                    break;
                }
            }
            out++;
        }
    }
    return out;
}

static char kind[100000][8];
static int a[100000], b[100000], id[100000], cost[100000];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        scanf("%7s", kind[i]);
        if (strcmp(kind[i], "BUY") != 0) scanf("%d", &a[i]);
        if (strcmp(kind[i], "ADD") == 0 || strcmp(kind[i], "PRICE") == 0) scanf("%d", &b[i]);
    }
    int n = run_store(q, kind, a, b, id, cost);
    for (int i = 0; i < n; i++) {
        if (id[i] < 0) puts("-1");
        else printf("%d %d\n", id[i], cost[i]);
    }
    return 0;
}
