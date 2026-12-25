#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long low[400005], pending[400005];
void build(int v, int lo, int hi, const long long* cap) {
    if (lo == hi) {
        low[v] = cap[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, cap);
    build(2 * v + 1, mid + 1, hi, cap);
    low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
}
void take(int v, long long x) {
    low[v] -= x;
    pending[v] += x;
}
void push(int v) {
    if (pending[v] != 0) {
        take(2 * v, pending[v]);
        take(2 * v + 1, pending[v]);
        pending[v] = 0;
    }
}
int load(int v, int lo, int hi, int l, int r, long long x) {
    if (l <= lo && hi <= r && low[v] >= x) {
        take(v, x);
        return 0;
    }
    if (lo == hi) {
        low[v] = 1000000000000000000LL;
        return 1;
    }
    push(v);
    int mid = (lo + hi) / 2;
    int trips = 0;
    if (l <= mid) trips += load(2 * v, lo, mid, l, r, x);
    if (r > mid) trips += load(2 * v + 1, mid + 1, hi, l, r, x);
    low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
    return trips;
}
void fit(int v, int lo, int hi, int i, long long c) {
    if (lo == hi) {
        low[v] = c;
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (i <= mid) fit(2 * v, lo, mid, i, c);
    else fit(2 * v + 1, mid + 1, hi, i, c);
    low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
}

/* ops[i] = (t, l, r, x): t = 1 adds load x to transformers l..r, t = 2 replaces transformer l by one of capacity r. Fill out and return the number of lines. */
int trip_counts(int n, const long long* cap, int q, long long (*ops)[4], long long* out) {
    build(1, 1, n, cap);
    int lines = 0;
    for (int i = 0; i < q; i++) {
        int t = ops[i][0], l = ops[i][1], r = ops[i][2], x = ops[i][3];
        if (t == 1) out[lines++] = load(1, 1, n, l, r, x);
        else fit(1, 1, n, l, r);
    }
    return lines;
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
        if (ops[i][0] == 1) scanf("%lld", &ops[i][3]);
    }
    long long* out = malloc(q * sizeof *out);
    int lines = trip_counts(n, cap, q, ops, out);
    for (int i = 0; i < lines; i++) printf("%lld\n", out[i]);
    return 0;
}
