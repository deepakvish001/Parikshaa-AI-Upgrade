#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define HUGE_V_LIMIT 1000000000000000LL
long long low[400005], high[400005], shiftBy[400005], bottom[400005], top[400005];
long long clip(long long y, long long b, long long c) {
    return y < b ? b : (y > c ? c : y);
}
void pull(int v) {
    low[v] = low[2 * v] < low[2 * v + 1] ? low[2 * v] : low[2 * v + 1];
    high[v] = high[2 * v] > high[2 * v + 1] ? high[2 * v] : high[2 * v + 1];
}
void apply(int v, long long a, long long b, long long c) {
    low[v] = clip(low[v] + a, b, c);
    high[v] = clip(high[v] + a, b, c);
    shiftBy[v] += a;
    bottom[v] = clip(bottom[v] + a, b, c);
    top[v] = clip(top[v] + a, b, c);
}
void build(int v, int lo, int hi, const long long* charge) {
    shiftBy[v] = 0;
    bottom[v] = -HUGE_V_LIMIT;
    top[v] = HUGE_V_LIMIT;
    if (lo == hi) {
        low[v] = high[v] = charge[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, charge);
    build(2 * v + 1, mid + 1, hi, charge);
    pull(v);
}
void push(int v) {
    apply(2 * v, shiftBy[v], bottom[v], top[v]);
    apply(2 * v + 1, shiftBy[v], bottom[v], top[v]);
    shiftBy[v] = 0;
    bottom[v] = -HUGE_V_LIMIT;
    top[v] = HUGE_V_LIMIT;
}
void update(int v, int lo, int hi, int l, int r, long long x, long long C) {
    if (l <= lo && hi <= r) {
        apply(v, x, 0, C);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, x, C);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, x, C);
    pull(v);
}
void ask(int v, int lo, int hi, int l, int r, long long* least, long long* most) {
    if (l <= lo && hi <= r) {
        if (low[v] < *least) *least = low[v];
        if (high[v] > *most) *most = high[v];
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) ask(2 * v, lo, mid, l, r, least, most);
    if (r > mid) ask(2 * v + 1, mid + 1, hi, l, r, least, most);
}

/* ops[i] = (t, l, r, x): t = 1 pushes x units into (or draws from) batteries l..r, t = 2 asks for the lowest and highest charge. Fill out and return the number of lines. */
int bank_levels(int n, long long C, const long long* charge, int q, long long (*ops)[4], long long (*out)[2]) {
    build(1, 1, n, charge);
    int lines = 0;
    for (int i = 0; i < q; i++) {
        int t = ops[i][0], l = ops[i][1], r = ops[i][2], x = ops[i][3];
        if (t == 1) {
            update(1, 1, n, l, r, x, C);
        } else {
            long long least = HUGE_V_LIMIT, most = -HUGE_V_LIMIT;
            ask(1, 1, n, l, r, &least, &most);
            out[lines][0] = least;
            out[lines++][1] = most;
        }
    }
    return lines;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long C;
    scanf("%lld", &C);
    long long* charge = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &charge[i]);
    long long (*ops)[4] = malloc(q * sizeof *ops);
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
        if (ops[i][0] == 1) scanf("%lld", &ops[i][3]);
    }
    long long (*out)[2] = malloc(q * sizeof *out);
    int lines = bank_levels(n, C, charge, q, ops, out);
    for (int i = 0; i < lines; i++) {
        if (out[i][1] == -1) printf("%lld\n", out[i][0]);
        else printf("%lld %lld\n", out[i][0], out[i][1]);
    }
    return 0;
}
