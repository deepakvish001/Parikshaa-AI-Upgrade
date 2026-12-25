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

/* The true value of a bend point is the stored one plus the offset; `before` holds negated places. */
typedef struct {
    Heap before, after;
    long long boff, aoff;
} Part;

/* Adds max(0, at - x) and returns how much the lowest value rises. */
static long long tilt(Heap* near_, long long noff, Heap* far_, long long foff, long long at) {
    long long place = near_->a[0] + noff;
    if (place >= at) {
        push(far_, -at - foff);
        return 0;
    }
    pop(near_);
    push(near_, at - noff);
    push(far_, -place - foff);
    return at - place;
}

/* Lists are 1-based. Returns the smallest number of complaints. */
long long least_shift(int n, const int* wish, const int* parent, const int* low, const int* high) {
    Part* part = (Part*)calloc(n + 1, sizeof(Part));
    for (int v = 1; v <= n; v++) {
        push(&part[v].before, -wish[v]);
        push(&part[v].after, wish[v]);
    }
    long long total = 0;
    for (int v = n; v > 1; v--) {
        Part *small = &part[v], *big = &part[parent[v]];
        small->boff += high[v];
        small->aoff -= low[v];
        if (big->before.len < small->before.len) {
            Part t = *big;
            *big = *small;
            *small = t;
        }
        for (int i = 0; i < small->before.len; i++)
            total += tilt(&big->after, big->aoff, &big->before, big->boff, -small->before.a[i] - small->boff);
        for (int i = 0; i < small->after.len; i++)
            total += tilt(&big->before, big->boff, &big->after, big->aoff, -small->after.a[i] - small->aoff);
        free(small->before.a);
        free(small->after.a);
    }
    free(part[1].before.a);
    free(part[1].after.a);
    free(part);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* wish = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* high = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &wish[i]);
    for (int i = 2; i <= n; i++) scanf("%d %d %d", &parent[i], &low[i], &high[i]);
    printf("%lld\n", least_shift(n, wish, parent, low, high));
    free(wish);
    free(parent);
    free(low);
    free(high);
    return 0;
}
