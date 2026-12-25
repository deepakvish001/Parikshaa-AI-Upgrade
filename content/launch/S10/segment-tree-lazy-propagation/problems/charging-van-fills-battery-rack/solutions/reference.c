#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total[400005], room[400005], units;
int edge[400005], mark[400005], last;

void pull(int v) {
    room[v] = room[2 * v] + room[2 * v + 1];
    edge[v] = edge[2 * v + 1] != 0 ? edge[2 * v + 1] : edge[2 * v];
}
void build(int v, int lo, int hi, const long long* cap) {
    if (lo == hi) {
        total[v] = room[v] = cap[lo - 1];
        edge[v] = lo;
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, cap);
    build(2 * v + 1, mid + 1, hi, cap);
    total[v] = total[2 * v] + total[2 * v + 1];
    pull(v);
}
/* m = 1: every battery of the node is full, m = 2: every one is empty */
void put(int v, int hi, int m) {
    mark[v] = m;
    room[v] = m == 1 ? 0 : total[v];
    edge[v] = m == 1 ? 0 : hi;
}
void push(int v, int lo, int hi) {
    if (mark[v] != 0) {
        int mid = (lo + hi) / 2;
        put(2 * v, mid, mark[v]);
        put(2 * v + 1, hi, mark[v]);
        mark[v] = 0;
    }
}
void pour(int v, int lo, int hi, int p) {
    if (hi < p || units == 0 || room[v] == 0) return;
    if (p <= lo && room[v] <= units) {
        units -= room[v];
        last = edge[v];
        put(v, hi, 1);
        return;
    }
    if (lo == hi) {
        room[v] -= units;
        units = 0;
        last = lo;
        return;
    }
    push(v, lo, hi);
    int mid = (lo + hi) / 2;
    pour(2 * v, lo, mid, p);
    pour(2 * v + 1, mid + 1, hi, p);
    pull(v);
}
long long drain(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        long long got = total[v] - room[v];
        put(v, hi, 2);
        return got;
    }
    push(v, lo, hi);
    int mid = (lo + hi) / 2;
    long long got = 0;
    if (l <= mid) got += drain(2 * v, lo, mid, l, r);
    if (r > mid) got += drain(2 * v + 1, mid + 1, hi, l, r);
    pull(v);
    return got;
}

/* ops[i] = (t, a, b, 0): t = 1 sends a van to battery a with b units, t = 2 takes batteries a..b out and empties them. Fill out and return the number of lines. */
int charge_rack(int n, const long long* cap, int q, long long (*ops)[4], long long (*out)[2]) {
    build(1, 1, n, cap);
    for (int i = 0; i < q; i++) {
        int t = ops[i][0], l = ops[i][1];
        long long r = ops[i][2];
        if (t == 1) {
            units = r;
            last = 0;
            pour(1, 1, n, l);
            out[i][0] = last;
            out[i][1] = units;
        } else {
            out[i][0] = drain(1, 1, n, l, r);
            out[i][1] = -1;
        }
    }
    return q;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* cap = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &cap[i]);
    long long (*ops)[4] = malloc(q * sizeof *ops);
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
    }
    long long (*out)[2] = malloc(q * sizeof *out);
    int lines = charge_rack(n, cap, q, ops, out);
    for (int i = 0; i < lines; i++) {
        if (out[i][1] == -1) printf("%lld\n", out[i][0]);
        else printf("%lld %lld\n", out[i][0], out[i][1]);
    }
    return 0;
}
