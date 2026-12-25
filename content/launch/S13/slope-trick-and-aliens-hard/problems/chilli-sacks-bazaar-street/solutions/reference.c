#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long* a;
    int len, cap;
} Heap;

static void push(Heap* h, long long x) {
    if (h->len == h->cap) {
        h->cap = h->cap ? 2 * h->cap : 4;
        h->a = (long long*)realloc(h->a, h->cap * sizeof(long long));
    }
    int i = h->len++;
    while (i > 0 && h->a[(i - 1) / 2] > x) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i] = x;
}

static long long pop(Heap* h) {
    long long top = h->a[0], x = h->a[--h->len];
    int i = 0;
    while (2 * i + 1 < h->len) {
        int c = 2 * i + 1;
        if (c + 1 < h->len && h->a[c + 1] < h->a[c]) c++;
        if (h->a[c] >= x) break;
        h->a[i] = h->a[c];
        i = c;
    }
    h->a[i] = x;
    return top;
}

/* Adds weight * max(0, at - x) and returns how much the minimum rises.
   A piece is place * 16 + weight; weight 15 never runs out. */
static long long tilt(Heap* near_, long long noff, Heap* far_, long long foff, long long at, int weight) {
    long long rise = 0;
    int moved = 0;
    while (weight > 0) {
        long long top = near_->a[0], place = (top >> 4) + noff;
        int amount = (int)(top & 15);
        if (place >= at) break;
        int part = weight < amount ? weight : amount;
        rise += part * (at - place);
        push(far_, (-place - foff) * 16 + part);
        if (amount != 15) {
            pop(near_);
            if (part < amount) push(near_, top - part);
        }
        weight -= part;
        moved += part;
    }
    if (weight > 0) push(far_, (-at - foff) * 16 + weight);
    if (moved > 0) push(near_, (at - noff) * 16 + moved);
    return rise;
}

static long long value_at(const Heap* h, long long off, long long at) {
    long long sum = 0;
    for (int i = 0; i < h->len; i++) {
        long long gap = at - (h->a[i] >> 4) - off;
        if (gap > 0) sum += gap * (h->a[i] & 15);
    }
    return sum;
}

/* Returns the smallest total cost, or -1. */
long long cheapest_moves(int n, const int* stock, const int* low, const int* high, const int* right, const int* left) {
    long long everything = 0, least = 0, most = 0;
    for (int i = 0; i < n; i++) {
        everything += stock[i];
        least += low[i];
        most += high[i];
    }
    if (everything < least || everything > most) return -1;
    Heap lheap = {0}, rheap = {0}; /* places in lheap are negated */
    push(&lheap, 15);
    push(&rheap, 15);
    long long loff = 0, roff = 0, total = 0, now = 0;
    for (int i = 0; i + 1 < n; i++) {
        loff -= low[i];
        roff += high[i];
        now += stock[i];
        total += tilt(&rheap, roff, &lheap, loff, now, right[i]);
        total += tilt(&lheap, loff, &rheap, roff, -now, left[i]);
    }
    loff -= low[n - 1];
    roff += high[n - 1];
    total += value_at(&rheap, roff, everything) + value_at(&lheap, loff, -everything);
    free(lheap.a);
    free(rheap.a);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* v[5];
    for (int k = 0; k < 5; k++) {
        v[k] = (int*)malloc((n + 1) * sizeof(int));
        for (int i = 0; i < (k < 3 ? n : n - 1); i++) scanf("%d", &v[k][i]);
    }
    printf("%lld\n", cheapest_moves(n, v[0], v[1], v[2], v[3], v[4]));
    for (int k = 0; k < 5; k++) free(v[k]);
    return 0;
}
