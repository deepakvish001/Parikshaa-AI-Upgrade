#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long top, second, many, width, total, debt;
    long long big_flow, big_debt, rest_flow, rest_debt;
} Block;

static Block b[1 << 20];

static void pull(int x) {
    const Block *p = &b[2 * x], *q = &b[2 * x + 1];
    Block* u = &b[x];
    u->total = p->total + q->total;
    u->debt = p->debt + q->debt;
    u->top = p->top > q->top ? p->top : q->top;
    u->many = (p->top == u->top ? p->many : 0) + (q->top == u->top ? q->many : 0);
    long long s1 = p->top == u->top ? p->second : p->top;
    long long s2 = q->top == u->top ? q->second : q->top;
    u->second = s1 > s2 ? s1 : s2;
}

static void apply(int x, long long big, long long big_debt, long long rest, long long rest_debt) {
    Block* u = &b[x];
    long long others = u->width - u->many;
    u->total += big * u->many + rest * others;
    u->debt += big_debt * u->many + rest_debt * others;
    u->top += big;
    if (others > 0) u->second += rest;
    u->big_flow += big;
    u->big_debt += big_debt;
    u->rest_flow += rest;
    u->rest_debt += rest_debt;
}

static void push(int x) {
    Block* u = &b[x];
    long long best = b[2 * x].top > b[2 * x + 1].top ? b[2 * x].top : b[2 * x + 1].top;
    for (int c = 2 * x; c <= 2 * x + 1; c++) {
        if (b[c].top == best) apply(c, u->big_flow, u->big_debt, u->rest_flow, u->rest_debt);
        else apply(c, u->rest_flow, u->rest_debt, u->rest_flow, u->rest_debt);
    }
    u->big_flow = u->big_debt = u->rest_flow = u->rest_debt = 0;
}

static void cap(int x, int lo, int hi, int l, int r, long long limit, long long t) {
    if (r < lo || hi < l || b[x].top <= limit) return;
    if (l <= lo && hi <= r && b[x].second < limit) {
        long long drop = limit - b[x].top;
        apply(x, drop, (int)((unsigned)drop * (unsigned)t), 0, 0);
        return;
    }
    push(x);
    int mid = (lo + hi) / 2;
    cap(2 * x, lo, mid, l, r, limit, t);
    cap(2 * x + 1, mid + 1, hi, l, r, limit, t);
    pull(x);
}

static void grow(int x, int lo, int hi, int l, int r, long long v, long long t) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        apply(x, v, v * t, v, v * t);
        return;
    }
    push(x);
    int mid = (lo + hi) / 2;
    grow(2 * x, lo, mid, l, r, v, t);
    grow(2 * x + 1, mid + 1, hi, l, r, v, t);
    pull(x);
}

static long long ask(int x, int lo, int hi, int l, int r, long long t) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return b[x].total * t - b[x].debt;
    push(x);
    int mid = (lo + hi) / 2;
    return ask(2 * x, lo, mid, l, r, t) + ask(2 * x + 1, mid + 1, hi, l, r, t);
}

/* events[i] is {1, t, l, r, x}, {2, t, l, r, v} or {3, t, l, r, 0}. Writes the answers to out, returns how many. */
int car_totals(int n, const int* flow, int q, int (*events)[5], long long* out) {
    int size = 1, asked = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) {
        Block* u = &b[size + i];
        u->top = u->total = i < n ? flow[i] : 0;
        u->second = -1;
        u->many = u->width = 1;
    }
    for (int x = size - 1; x > 0; x--) {
        b[x].width = 2 * b[2 * x].width;
        pull(x);
    }
    for (int i = 0; i < q; i++) {
        const int* e = events[i];
        if (e[0] == 1) cap(1, 1, size, e[2], e[3], e[4], e[1]);
        else if (e[0] == 2) grow(1, 1, size, e[2], e[3], e[4], e[1]);
        else out[asked++] = ask(1, 1, size, e[2], e[3], e[1]);
    }
    return asked;
}

int main(void) {
    int k, g, q;
    if (scanf("%d %d %d", &k, &g, &q) != 3) return 0;
    int n = k * g;
    int* flow = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < k; j++) {
        scanf("%d", &flow[j * g]);
        for (int i = j * g + 1; i < (j + 1) * g; i++) flow[i] = flow[j * g];
    }
    int (*events)[5] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d %d", &events[i][0], &events[i][1], &events[i][2], &events[i][3]);
        if (events[i][0] != 3) scanf("%d", &events[i][4]);
    }
    long long* out = (long long*)malloc(q * sizeof(long long));
    int asked = car_totals(n, flow, q, events, out);
    for (int i = 0; i < asked; i++) printf("%lld\n", out[i]);
    free(flow);
    free(events);
    free(out);
    return 0;
}
