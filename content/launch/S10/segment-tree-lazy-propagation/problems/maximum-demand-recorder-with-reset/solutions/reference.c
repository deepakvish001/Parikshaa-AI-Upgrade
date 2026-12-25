#include <stdio.h>
#include <stdlib.h>
#include <string.h>

const long long LOWEST = -100000000000000000LL;
long long now[400005], peak[400005], ta[400005], tb[400005], tA[400005], tB[400005];
int wiped[400005];

long long larger(long long x, long long y) {
    return x > y ? x : y;
}
void pull(int v) {
    now[v] = larger(now[2 * v], now[2 * v + 1]);
    peak[v] = larger(peak[2 * v], peak[2 * v + 1]);
}
void clearTag(int v) {
    ta[v] = 0;
    tb[v] = tA[v] = tB[v] = LOWEST;
    wiped[v] = 0;
}
void build(int v, int lo, int hi, const long long* load) {
    clearTag(v);
    if (lo == hi) {
        now[v] = peak[v] = load[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, load);
    build(2 * v + 1, mid + 1, hi, load);
    pull(v);
}
void apply(int v, long long a, long long b, long long A, long long B, int wipe) {
    long long reached = larger(now[v] + A, B);
    peak[v] = wipe ? reached : larger(peak[v], reached);
    now[v] = larger(now[v] + a, b);
    long long path = larger(ta[v] + A, LOWEST);
    long long fixed = larger(tb[v] + A, B);
    if (wipe) {
        tA[v] = path;
        tB[v] = larger(fixed, LOWEST);
        wiped[v] = 1;
    } else {
        tA[v] = larger(tA[v], path);
        tB[v] = larger(tB[v], fixed);
    }
    ta[v] = larger(ta[v] + a, LOWEST);
    tb[v] = larger(tb[v] + a, b);
}
void push(int v) {
    apply(2 * v, ta[v], tb[v], tA[v], tB[v], wiped[v]);
    apply(2 * v + 1, ta[v], tb[v], tA[v], tB[v], wiped[v]);
    clearTag(v);
}
void update(int v, int lo, int hi, int l, int r, long long a, long long b, int wipe) {
    if (l <= lo && hi <= r) {
        apply(v, a, b, a, b, wipe);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, a, b, wipe);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, a, b, wipe);
    pull(v);
}
long long ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return peak[v];
    push(v);
    int mid = (lo + hi) / 2;
    long long res = LOWEST;
    if (l <= mid) res = ask(2 * v, lo, mid, l, r);
    if (r > mid) res = larger(res, ask(2 * v + 1, mid + 1, hi, l, r));
    return res;
}

/* ops[i] = (t, l, r, x): t = 1 adds x, t = 2 sets the load to x, t = 3 asks for the highest recorded peak, t = 4 resets the recorders. Fill out and return the number of lines. */
int peak_recorder(int n, const long long* load, int q, long long (*ops)[4], long long* out) {
    build(1, 1, n, load);
    int lines = 0;
    for (int i = 0; i < q; i++) {
        int t = ops[i][0], l = ops[i][1], r = ops[i][2];
        long long x = ops[i][3];
        if (t == 1) update(1, 1, n, l, r, x, LOWEST, 0);
        else if (t == 2) update(1, 1, n, l, r, LOWEST, x, 0);
        else if (t == 3) out[lines++] = ask(1, 1, n, l, r);
        else update(1, 1, n, l, r, 0, LOWEST, 1);
    }
    return lines;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* load = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &load[i]);
    long long (*ops)[4] = malloc(q * sizeof *ops);
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
        if (ops[i][0] == 1 || ops[i][0] == 2) scanf("%lld", &ops[i][3]);
    }
    long long* out = malloc(q * sizeof *out);
    int lines = peak_recorder(n, load, q, ops, out);
    for (int i = 0; i < lines; i++) printf("%lld\n", out[i]);
    return 0;
}
