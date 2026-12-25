#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long base[400005], flow[400005], heat[400005], pending[400005];
void pull(int v) {
    flow[v] = flow[2 * v] + flow[2 * v + 1];
    heat[v] = heat[2 * v] + heat[2 * v + 1];
}
void build(int v, int lo, int hi, const long long* res, const long long* cur) {
    if (lo == hi) {
        base[v] = res[lo - 1];
        flow[v] = res[lo - 1] * cur[lo - 1];
        heat[v] = flow[v] * cur[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, res, cur);
    build(2 * v + 1, mid + 1, hi, res, cur);
    base[v] = base[2 * v] + base[2 * v + 1];
    pull(v);
}
void change(int v, long long x) {
    heat[v] += 2 * x * flow[v] + x * x * base[v];
    flow[v] += x * base[v];
    pending[v] += x;
}
void push(int v) {
    if (pending[v] != 0) {
        change(2 * v, pending[v]);
        change(2 * v + 1, pending[v]);
        pending[v] = 0;
    }
}
void update(int v, int lo, int hi, int l, int r, long long x) {
    if (l <= lo && hi <= r) {
        change(v, x);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, x);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, x);
    pull(v);
}
long long ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return heat[v];
    push(v);
    int mid = (lo + hi) / 2;
    long long total = 0;
    if (l <= mid) total += ask(2 * v, lo, mid, l, r);
    if (r > mid) total += ask(2 * v + 1, mid + 1, hi, l, r);
    return total;
}

/* ops[i] = (t, l, r, x): t = 1 adds x to the current of sections l..r, t = 2 asks for the heat of l..r. Fill out and return the number of lines. */
int heat_loss(int n, const long long* res, const long long* cur, int q, long long (*ops)[4], long long* out) {
    build(1, 1, n, res, cur);
    int lines = 0;
    for (int i = 0; i < q; i++) {
        int t = ops[i][0], l = ops[i][1], r = ops[i][2], x = ops[i][3];
        if (t == 1) update(1, 1, n, l, r, x);
        else out[lines++] = ask(1, 1, n, l, r);
    }
    return lines;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* res = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &res[i]);
    long long* cur = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &cur[i]);
    long long (*ops)[4] = malloc(q * sizeof *ops);
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
        if (ops[i][0] == 1) scanf("%lld", &ops[i][3]);
    }
    long long* out = malloc(q * sizeof *out);
    int lines = heat_loss(n, res, cur, q, ops, out);
    for (int i = 0; i < lines; i++) printf("%lld\n", out[i]);
    return 0;
}
