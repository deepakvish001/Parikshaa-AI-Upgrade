#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long top, second, first, last, big, rest;
    int changes;
} Block;

static Block b[1 << 20];

static long long larger(long long a, long long c) { return a > c ? a : c; }

static void pull(int x) {
    const Block *p = &b[2 * x], *q = &b[2 * x + 1];
    Block* u = &b[x];
    u->first = p->first;
    u->last = q->last;
    u->changes = p->changes + q->changes + (p->last != q->first);
    u->top = larger(p->top, q->top);
    u->second = larger(p->top == u->top ? p->second : p->top, q->top == u->top ? q->second : q->top);
}

static void apply(int x, long long big, long long rest) {
    Block* u = &b[x];
    u->first += u->first == u->top ? big : rest;
    u->last += u->last == u->top ? big : rest;
    u->top += big;
    if (u->second >= 0) u->second += rest;
    u->big += big;
    u->rest += rest;
}

static void push(int x) {
    long long best = larger(b[2 * x].top, b[2 * x + 1].top);
    for (int c = 2 * x; c <= 2 * x + 1; c++) apply(c, b[c].top == best ? b[x].big : b[x].rest, b[x].rest);
    b[x].big = b[x].rest = 0;
}

static void cap(int x, int lo, int hi, int l, int r, long long value) {
    if (r < lo || hi < l || b[x].top <= value) return;
    if (l <= lo && hi <= r && b[x].second < value) {
        apply(x, value - b[x].top, 0);
        return;
    }
    push(x);
    int mid = (lo + hi) / 2;
    cap(2 * x, lo, mid, l, r, value);
    cap(2 * x + 1, mid + 1, hi, l, r, value);
    pull(x);
}

static void lift(int x, int lo, int hi, int l, int r, long long value) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        apply(x, value, value);
        return;
    }
    push(x);
    int mid = (lo + hi) / 2;
    lift(2 * x, lo, mid, l, r, value);
    lift(2 * x + 1, mid + 1, hi, l, r, value);
    pull(x);
}

/* Walks the range from left to right; *before is the limit just before the block, or -1. */
static int ask(int x, int lo, int hi, int l, int r, long long* before) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) {
        int boards = b[x].changes + (b[x].first != *before);
        *before = b[x].last;
        return boards;
    }
    push(x);
    int mid = (lo + hi) / 2;
    int left = ask(2 * x, lo, mid, l, r, before);
    return left + ask(2 * x + 1, mid + 1, hi, l, r, before);
}

/* steps[i] is {1, l, r, x}, {2, l, r, v} or {3, l, r, 0}. Writes the answers to out, returns how many. */
int speed_boards(int n, const int* limit, int q, long long (*steps)[4], int* out) {
    int size = 1, asked = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) {
        Block* u = &b[size + i];
        u->top = u->first = u->last = i < n ? limit[i] : 0;
        u->second = -1;
    }
    for (int x = size - 1; x > 0; x--) pull(x);
    for (int i = 0; i < q; i++) {
        int l = (int)steps[i][1], r = (int)steps[i][2];
        if (steps[i][0] == 1) {
            cap(1, 1, size, l, r, steps[i][3]);
        } else if (steps[i][0] == 2) {
            lift(1, 1, size, l, r, steps[i][3]);
        } else {
            long long before = -1;
            out[asked++] = ask(1, 1, size, l, r, &before);
        }
    }
    return asked;
}

int main(void) {
    int k, g, q;
    if (scanf("%d %d %d", &k, &g, &q) != 3) return 0;
    int n = k * g;
    int* limit = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < k; j++) {
        scanf("%d", &limit[j * g]);
        for (int i = j * g + 1; i < (j + 1) * g; i++) limit[i] = limit[j * g];
    }
    long long (*steps)[4] = calloc(q, sizeof(*steps));
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &steps[i][0], &steps[i][1], &steps[i][2]);
        if (steps[i][0] != 3) scanf("%lld", &steps[i][3]);
    }
    int* out = (int*)malloc(q * sizeof(int));
    int asked = speed_boards(n, limit, q, steps, out);
    for (int i = 0; i < asked; i++) printf("%d\n", out[i]);
    free(limit);
    free(steps);
    free(out);
    return 0;
}
