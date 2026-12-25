#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cnt[400005][10];
int shift_[400005];

void pull(int v) {
    for (int d = 0; d < 10; d++) cnt[v][d] = cnt[2 * v][d] + cnt[2 * v + 1][d];
}
void build(int v, int lo, int hi, const long long* dial) {
    if (lo == hi) {
        cnt[v][dial[lo - 1]] = 1;
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, dial);
    build(2 * v + 1, mid + 1, hi, dial);
    pull(v);
}
void turn(int v, int k) {
    int moved[10];
    for (int d = 0; d < 10; d++) moved[(d + k) % 10] = cnt[v][d];
    for (int d = 0; d < 10; d++) cnt[v][d] = moved[d];
    shift_[v] = (shift_[v] + k) % 10;
}
void push(int v) {
    if (shift_[v]) {
        turn(2 * v, shift_[v]);
        turn(2 * v + 1, shift_[v]);
        shift_[v] = 0;
    }
}
void update(int v, int lo, int hi, int l, int r, int k) {
    if (l <= lo && hi <= r) {
        turn(v, k);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * v, lo, mid, l, r, k);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, k);
    pull(v);
}
long long ask(int v, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        long long s = 0;
        for (int d = 0; d < 10; d++) s += 1LL * d * cnt[v][d];
        return s;
    }
    push(v);
    int mid = (lo + hi) / 2;
    long long res = 0;
    if (l <= mid) res += ask(2 * v, lo, mid, l, r);
    if (r > mid) res += ask(2 * v + 1, mid + 1, hi, l, r);
    return res;
}

/* ops[i] = (t, l, r, k): t = 1 adds k units to meters l..r, t = 2 asks for the digit total of l..r. Fill out and return the number of lines. */
int dial_sum(int n, const long long* dial, int q, long long (*ops)[4], long long* out) {
    build(1, 1, n, dial);
    int lines = 0;
    for (int i = 0; i < q; i++) {
        int t = ops[i][0], l = ops[i][1], r = ops[i][2], k = ops[i][3] % 10;
        if (t == 1) update(1, 1, n, l, r, k);
        else out[lines++] = ask(1, 1, n, l, r);
    }
    return lines;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* dial = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &dial[i]);
    long long (*ops)[4] = malloc(q * sizeof *ops);
    for (int i = 0; i < q; i++) {
        scanf("%lld %lld %lld", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
        if (ops[i][0] == 1) scanf("%lld", &ops[i][3]);
    }
    long long* out = malloc(q * sizeof *out);
    int lines = dial_sum(n, dial, q, ops, out);
    for (int i = 0; i < lines; i++) printf("%lld\n", out[i]);
    return 0;
}
