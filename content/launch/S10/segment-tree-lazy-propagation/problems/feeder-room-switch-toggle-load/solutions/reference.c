#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total[400005], live_[400005];
int flip_[400005];

void build(int v, int lo, int hi, const long long* load, const long long* on) {
    if (lo == hi) {
        total[v] = load[lo - 1];
        live_[v] = load[lo - 1] * on[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, load, on);
    build(2 * v + 1, mid + 1, hi, load, on);
    total[v] = total[2 * v] + total[2 * v + 1];
    live_[v] = live_[2 * v] + live_[2 * v + 1];
}
void press(int v) {
    live_[v] = total[v] - live_[v];
    flip_[v] = !flip_[v];
}
void push(int v) {
    if (flip_[v]) {
        press(2 * v);
        press(2 * v + 1);
        flip_[v] = 0;
    }
}
void toggle(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        press(v);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) toggle(2 * v, lo, mid, l, r);
    if (r > mid) toggle(2 * v + 1, mid + 1, hi, l, r);
    live_[v] = live_[2 * v] + live_[2 * v + 1];
}
long long ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return live_[v];
    push(v);
    int mid = (lo + hi) / 2;
    long long res = 0;
    if (l <= mid) res += ask(2 * v, lo, mid, l, r);
    if (r > mid) res += ask(2 * v + 1, mid + 1, hi, l, r);
    return res;
}

/* ops[i] = (t, l, r, 0): t = 1 toggles switches l..r, t = 2 asks for the ON load of l..r. Fill out and return the number of lines. */
int feeder_load(int n, const long long* load, const long long* on, int q, long long (*ops)[4], long long* out) {
    build(1, 1, n, load, on);
    int lines = 0;
    for (int i = 0; i < q; i++) {
        int t = ops[i][0], l = ops[i][1], r = ops[i][2];
        if (t == 1) toggle(1, 1, n, l, r);
        else out[lines++] = ask(1, 1, n, l, r);
    }
    return lines;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* load = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &load[i]);
    long long* on = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &on[i]);
    long long (*ops)[4] = malloc(q * sizeof *ops);
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
    }
    long long* out = malloc(q * sizeof *out);
    int lines = feeder_load(n, load, on, q, ops, out);
    for (int i = 0; i < lines; i++) printf("%lld\n", out[i]);
    return 0;
}
