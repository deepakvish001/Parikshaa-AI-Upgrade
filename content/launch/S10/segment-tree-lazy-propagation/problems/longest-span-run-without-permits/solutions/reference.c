#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int len, low, pre, suf, best;
} Part;
Part node[400005];
int pending[400005];

Part join(Part a, Part b) {
    int m = a.low < b.low ? a.low : b.low;
    int ap = 0, as = 0, ab = 0, bp = 0, bs = 0, bb = 0;
    if (a.low == m) { ap = a.pre; as = a.suf; ab = a.best; }
    if (b.low == m) { bp = b.pre; bs = b.suf; bb = b.best; }
    Part c;
    c.len = a.len + b.len;
    c.low = m;
    c.pre = ap == a.len ? a.len + bp : ap;
    c.suf = bs == b.len ? b.len + as : bs;
    c.best = ab > bb ? ab : bb;
    if (as + bp > c.best) c.best = as + bp;
    return c;
}
void build(int v, int lo, int hi) {
    node[v].len = node[v].pre = node[v].suf = node[v].best = hi - lo + 1;
    if (lo == hi) return;
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
}
void addTo(int v, int d) {
    node[v].low += d;
    pending[v] += d;
}
void push(int v) {
    if (pending[v] != 0) {
        addTo(2 * v, pending[v]);
        addTo(2 * v + 1, pending[v]);
        pending[v] = 0;
    }
}
void update(int v, int lo, int hi, int l, int r, int d) {
    if (l <= lo && hi <= r) {
        addTo(v, d);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, d);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, d);
    node[v] = join(node[2 * v], node[2 * v + 1]);
}
Part ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return node[v];
    push(v);
    int mid = (lo + hi) / 2;
    if (r <= mid) return ask(2 * v, lo, mid, l, r);
    if (l > mid) return ask(2 * v + 1, mid + 1, hi, l, r);
    return join(ask(2 * v, lo, mid, l, r), ask(2 * v + 1, mid + 1, hi, l, r));
}

/* ops[i] = (t, l, r, 0): t = 1 opens a permit on l..r, t = 2 closes one, t = 3 asks for the longest free run inside l..r. Fill out and return the number of lines. */
int free_stretch(int n, int q, long long (*ops)[4], long long* out) {
    build(1, 1, n);
    int lines = 0;
    for (int i = 0; i < q; i++) {
        int t = ops[i][0], l = ops[i][1], r = ops[i][2];
        if (t == 3) {
            Part res = ask(1, 1, n, l, r);
            out[lines++] = res.low == 0 ? res.best : 0;
        } else {
            update(1, 1, n, l, r, t == 1 ? 1 : -1);
        }
    }
    return lines;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long (*ops)[4] = malloc(q * sizeof *ops);
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
    }
    long long* out = malloc(q * sizeof *out);
    int lines = free_stretch(n, q, ops, out);
    for (int i = 0; i < lines; i++) printf("%lld\n", out[i]);
    return 0;
}
