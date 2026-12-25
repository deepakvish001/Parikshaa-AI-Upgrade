#include <bits/stdc++.h>
using namespace std;

struct Part {
    int len, low, pre, suf, best;
};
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

// ops[i] = (t, l, r, 0): t = 1 opens a permit on l..r, t = 2 closes one, t = 3 asks for the longest free run inside l..r.
vector<long long> freeStretch(int n, const vector<array<long long, 4>>& ops) {
    build(1, 1, n);
    vector<long long> out;
    for (const auto& op : ops) {
        int t = op[0], l = op[1], r = op[2];  // viz: op
        if (t == 3) {
            Part res = ask(1, 1, n, l, r);
            out.push_back(res.low == 0 ? res.best : 0);
        } else {
            update(1, 1, n, l, r, t == 1 ? 1 : -1);
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
    }
    for (long long v : freeStretch(n, ops)) cout << v << '\n';
    return 0;
}
