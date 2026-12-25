#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int top, second, step; /* longest, second longest, gcd of differences below the longest */
} Block;

static Block b[1 << 20];

static int common(int a, int c) {
    while (c != 0) {
        int r = a % c;
        a = c;
        c = r;
    }
    return a;
}

static void add(Block* u, int c) {
    if (c < 0 || c == u->top) return;
    if (u->second >= 0) u->step = common(u->step, abs(c - u->second));
    if (c > u->second) u->second = c;
}

static void pull(int x) {
    const Block *p = &b[2 * x], *q = &b[2 * x + 1];
    Block u;
    u.top = p->top > q->top ? p->top : q->top;
    u.second = -1;
    u.step = common(p->step, q->step);
    add(&u, p->top);
    add(&u, p->second);
    add(&u, q->top);
    add(&u, q->second);
    b[x] = u;
}

static void push(int x) {
    for (int c = 2 * x; c <= 2 * x + 1; c++)
        if (b[c].top > b[x].top) b[c].top = b[x].top;
}

static void cut(int x, int lo, int hi, int l, int r, int limit) {
    if (r < lo || hi < l || b[x].top <= limit) return;
    if (l <= lo && hi <= r && b[x].second < limit) {
        b[x].top = limit;
        return;
    }
    push(x);
    int mid = (lo + hi) / 2;
    cut(2 * x, lo, mid, l, r, limit);
    cut(2 * x + 1, mid + 1, hi, l, r, limit);
    pull(x);
}

static void replace(int x, int lo, int hi, int p, int c) {
    if (lo == hi) {
        b[x].top = c;
        return;
    }
    push(x);
    int mid = (lo + hi) / 2;
    if (p <= mid) replace(2 * x, lo, mid, p, c);
    else replace(2 * x + 1, mid + 1, hi, p, c);
    pull(x);
}

static int ask(int x, int lo, int hi, int l, int r, int d) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) {
        int tick = b[x].top + d;
        if (b[x].second >= 0) tick = common(common(tick, b[x].second + d), b[x].step);
        return tick;
    }
    push(x);
    int mid = (lo + hi) / 2;
    return common(ask(2 * x, lo, mid, l, r, d), ask(2 * x + 1, mid + 1, hi, l, r, d));
}

/* orders[i] is {1, l, r, x}, {2, p, c, 0} or {3, l, r, d}. Writes the answers to out, returns how many. */
int common_ticks(int n, const int* cycle, int q, int (*orders)[4], int* out) {
    int size = 1, asked = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) {
        b[size + i].top = i < n ? cycle[i] : -1;
        b[size + i].second = -1;
        b[size + i].step = 0;
    }
    for (int x = size - 1; x > 0; x--) pull(x);
    for (int i = 0; i < q; i++) {
        const int* e = orders[i];
        if (e[0] == 1) cut(1, 1, size, e[1], e[2], e[3]);
        else if (e[0] == 2) replace(1, 1, size, e[1], e[2]);
        else out[asked++] = ask(1, 1, size, e[1], e[2], e[3]);
    }
    return asked;
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int* cycle = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &cycle[i]);
    for (int i = k; i < n; i++) cycle[i] = cycle[i - k];
    int (*orders)[4] = calloc(q, sizeof(*orders));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &orders[i][0], &orders[i][1], &orders[i][2]);
        if (orders[i][0] != 2) scanf("%d", &orders[i][3]);
    }
    int* out = (int*)malloc(q * sizeof(int));
    int asked = common_ticks(n, cycle, q, orders, out);
    for (int i = 0; i < asked; i++) printf("%d\n", out[i]);
    free(cycle);
    free(orders);
    free(out);
    return 0;
}
