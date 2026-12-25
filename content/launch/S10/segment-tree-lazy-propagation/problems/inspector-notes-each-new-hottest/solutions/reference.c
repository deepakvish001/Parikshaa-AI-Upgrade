#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long top_[120005], add_[120005];
static int right_[120005];
static long long hottest_;
static int noted_;

static void shift_(int node, long long x) {
    top_[node] += x;
    add_[node] += x;
}

static void push_(int node) {
    if (add_[node]) {
        shift_(2 * node, add_[node]);
        shift_(2 * node + 1, add_[node]);
        add_[node] = 0;
    }
}

static int beat_(int node, int lo, int hi, long long bar) {
    if (top_[node] <= bar) return 0;
    if (lo == hi) return 1;
    push_(node);
    int mid = (lo + hi) / 2;
    if (top_[2 * node] <= bar) return beat_(2 * node + 1, mid + 1, hi, bar);
    return beat_(2 * node, lo, mid, bar) + right_[node];
}

static void pull_(int node, int mid, int hi) {
    top_[node] = top_[2 * node] > top_[2 * node + 1] ? top_[2 * node] : top_[2 * node + 1];
    right_[node] = beat_(2 * node + 1, mid + 1, hi, top_[2 * node]);
}

static void build_(int node, int lo, int hi, const int* t) {
    if (lo == hi) { top_[node] = t[lo]; return; }
    int mid = (lo + hi) / 2;
    build_(2 * node, lo, mid, t);
    build_(2 * node + 1, mid + 1, hi, t);
    pull_(node, mid, hi);
}

static void update_(int node, int lo, int hi, int l, int r, long long x) {
    if (l <= lo && hi <= r) { shift_(node, x); return; }
    push_(node);
    int mid = (lo + hi) / 2;
    if (l <= mid) update_(2 * node, lo, mid, l, r, x);
    if (r > mid) update_(2 * node + 1, mid + 1, hi, l, r, x);
    pull_(node, mid, hi);
}

static void walk_(int node, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) {
        noted_ += beat_(node, lo, hi, hottest_);
        if (top_[node] > hottest_) hottest_ = top_[node];
        return;
    }
    push_(node);
    int mid = (lo + hi) / 2;
    if (l <= mid) walk_(2 * node, lo, mid, l, r);
    if (r > mid) walk_(2 * node + 1, mid + 1, hi, l, r);
}

/* ops[i] is {kind, l, r, x}, with x equal to 0 for a walk. Writes the counts to out and returns their number. */
int noted_counts(int n, const int* temp, int q, int (*ops)[4], int* out) {
    build_(1, 0, n - 1, temp);
    int k = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[i][0], l = ops[i][1] - 1, r = ops[i][2] - 1;
        if (kind == 1) {
            update_(1, 0, n - 1, l, r, ops[i][3]);
        } else {
            hottest_ = -(1LL << 62);
            noted_ = 0;
            walk_(1, 0, n - 1, l, r);
            out[k++] = noted_;
        }
    }
    return k;
}

int main(void) {
    static int temp[30005], ops[30005][4], out[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &temp[i]);
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &ops[i][0], &ops[i][1], &ops[i][2]);
        if (ops[i][0] == 1) scanf("%d", &ops[i][3]);
    }
    int k = noted_counts(n, temp, q, ops, out);
    for (int i = 0; i < k; i++) printf("%d\n", out[i]);
    return 0;
}
