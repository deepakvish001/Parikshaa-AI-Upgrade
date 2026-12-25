#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key;
    int have;
} Entry;

typedef struct {
    Entry* at;
    int size;
} Heap;

/* a min heap by key */
static void push(Heap* h, long long key, int have) {
    int i = h->size++;
    while (i && h->at[(i - 1) / 2].key > key) {
        h->at[i] = h->at[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->at[i].key = key;
    h->at[i].have = have;
}

static Entry pop(Heap* h) {
    Entry top = h->at[0], last = h->at[--h->size];
    int i = 0;
    for (;;) {
        int c = 2 * i + 1;
        if (c >= h->size) break;
        if (c + 1 < h->size && h->at[c + 1].key < h->at[c].key) c++;
        if (h->at[c].key >= last.key) break;
        h->at[i] = h->at[c];
        i = c;
    }
    h->at[i] = last;
    return top;
}

long long cheapest_shift(int n, const long long* a, const int* w, const int* l, const int* r) {
    Heap left = {malloc((6 * n + 10) * sizeof(Entry)), 0};
    Heap right = {malloc((6 * n + 10) * sizeof(Entry)), 0};
    long long add_left = 0, add_right = 0, cost = 0;
    for (int i = 0; i < n; i++) {
        if (i) {
            add_left += l[i - 1];
            add_right += r[i - 1];
        }
        long long x = a[i];
        push(&left, -(x - add_left), w[i]);
        int need = w[i];
        while (need > 0) {
            Entry e = pop(&left);
            long long top = -e.key + add_left;
            int take = e.have < need ? e.have : need;
            cost += take * (top - x);
            push(&right, top - add_right, take);
            if (e.have > take) push(&left, e.key, e.have - take);
            need -= take;
        }
        push(&right, x - add_right, w[i]);
        need = w[i];
        while (need > 0) {
            Entry e = pop(&right);
            long long bottom = e.key + add_right;
            int take = e.have < need ? e.have : need;
            cost += take * (x - bottom);
            push(&left, -(bottom - add_left), take);
            if (e.have > take) push(&right, e.key, e.have - take);
            need -= take;
        }
    }
    return cost;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = malloc(n * sizeof(long long));
    int* w = malloc(n * sizeof(int));
    int* l = malloc(n * sizeof(int));
    int* r = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %d", &a[i], &w[i]);
    for (int i = 0; i + 1 < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", cheapest_shift(n, a, w, l, r));
    return 0;
}
